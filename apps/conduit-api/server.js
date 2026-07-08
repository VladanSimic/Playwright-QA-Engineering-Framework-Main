import bcrypt from 'bcryptjs';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import slugify from 'slugify';
import { randomUUID } from 'node:crypto';

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 3001);
const jwtSecret = process.env.JWT_SECRET ?? 'local-playwright-secret';
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const metrics = { requests: 0, errors: 0, startedAt: new Date().toISOString() };
const testEmailOutbox = [];

function recordTestEmail(to, subject, body) {
  testEmailOutbox.push({ id: randomUUID(), to, subject, body, createdAt: new Date().toISOString() });
  if (testEmailOutbox.length > 100) testEmailOutbox.shift();
}


app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') ?? true, credentials: false }));
app.use(express.json());
app.use((req, res, next) => {
  const requestId = req.header('x-request-id') || randomUUID();
  req.requestId = requestId;
  res.setHeader('x-request-id', requestId);
  const started = Date.now();
  metrics.requests += 1;
  res.on('finish', () => {
    if (res.statusCode >= 500) metrics.errors += 1;
    console.log(JSON.stringify({ level: res.statusCode >= 500 ? 'error' : 'info', requestId, method: req.method, path: req.path, status: res.statusCode, durationMs: Date.now() - started }));
  });
  next();
});

const error = (field, message) => ({ errors: { [field]: [message] } });
const isString = (value) => typeof value === 'string';
const isNonEmptyString = (value) => isString(value) && value.trim().length > 0;
const isEmail = (value) => isString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
const iso = (value) => new Date(value).toISOString();
const tokenFor = (user) => jwt.sign({ sub: user.id, username: user.username }, jwtSecret, { expiresIn: '7d' });

function authRequired(req, res, next) {
  const header = req.header('authorization') || '';
  const token = header.replace(/^Token\s+/i, '').replace(/^Bearer\s+/i, '');
  if (!token) return res.status(401).json(error('authorization', 'is required'));

  try {
    const payload = jwt.verify(token, jwtSecret);
    req.userId = payload.sub;
    return next();
  } catch (_err) {
    return res.status(401).json(error('authorization', 'is invalid'));
  }
}

async function currentUser(req) {
  if (!req.userId) return null;
  const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [req.userId]);
  return rows[0] ?? null;
}

async function optionalAuth(req, _res, next) {
  const header = req.header('authorization') || '';
  const token = header.replace(/^Token\s+/i, '').replace(/^Bearer\s+/i, '');
  if (!token) return next();
  try {
    const payload = jwt.verify(token, jwtSecret);
    req.userId = payload.sub;
  } catch (_err) {
    // Optional auth should not fail public feed reads.
  }
  return next();
}

function userDto(user, token) {
  return {
    email: user.email,
    token: token ?? tokenFor(user),
    username: user.username,
    bio: user.bio,
    image: user.image,
  };
}

function profileDto(user) {
  return {
    username: user.username,
    bio: user.bio,
    image: user.image,
    following: false,
  };
}

async function articleDto(row, viewerId = null) {
  const favorites = await pool.query('SELECT COUNT(*)::int AS count FROM favorites WHERE article_id = $1', [row.id]);
  const favorited = viewerId
    ? (await pool.query('SELECT 1 FROM favorites WHERE user_id = $1 AND article_id = $2', [viewerId, row.id])).rowCount > 0
    : false;

  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    body: row.body,
    tagList: row.tag_list ?? [],
    createdAt: iso(row.created_at),
    updatedAt: iso(row.updated_at),
    favorited,
    favoritesCount: favorites.rows[0].count,
    author: profileDto({ username: row.author_username, bio: row.author_bio, image: row.author_image }),
  };
}

async function findArticle(slug) {
  const { rows } = await pool.query(
    `SELECT a.*, u.username AS author_username, u.bio AS author_bio, u.image AS author_image
     FROM articles a
     JOIN users u ON u.id = a.author_id
     WHERE a.slug = $1`,
    [slug],
  );
  return rows[0] ?? null;
}

async function uniqueSlug(title) {
  const base = slugify(title, { lower: true, strict: true }) || 'article';
  let slug = base;
  let suffix = 1;
  while (true) {
    const { rowCount } = await pool.query('SELECT 1 FROM articles WHERE slug = $1', [slug]);
    if (rowCount === 0) return slug;
    suffix += 1;
    slug = `${base}-${suffix}`;
  }
}

app.get('/health', async (_req, res) => {
  await pool.query('SELECT 1');
  res.json({ status: 'ok' });
});

app.get('/metrics', async (_req, res) => {
  const db = await pool.query('SELECT COUNT(*)::int AS users FROM users');
  res.type('text/plain').send([
    '# HELP conduit_requests_total Total API requests observed by the local demo app',
    '# TYPE conduit_requests_total counter',
    `conduit_requests_total ${metrics.requests}`,
    '# HELP conduit_errors_total Total 5xx API responses observed by the local demo app',
    '# TYPE conduit_errors_total counter',
    `conduit_errors_total ${metrics.errors}`,
    '# HELP conduit_users_total Total registered users in local database',
    '# TYPE conduit_users_total gauge',
    `conduit_users_total ${db.rows[0].users}`,
    '# HELP conduit_uptime_seconds API process uptime in seconds',
    '# TYPE conduit_uptime_seconds gauge',
    `conduit_uptime_seconds ${Math.round(process.uptime())}`,
    '',
  ].join('\n'));
});

app.get('/test-support/emails', (_req, res) => {
  res.json({ emails: testEmailOutbox });
});

app.delete('/test-support/emails', (_req, res) => {
  testEmailOutbox.length = 0;
  res.status(204).send();
});

app.post('/api/users', async (req, res) => {
  const input = req.body?.user ?? {};
  if (!isNonEmptyString(input.username)) return res.status(422).json(error('username', 'is required'));
  if (!isEmail(input.email)) return res.status(422).json(error('email', 'is invalid'));
  if (!isNonEmptyString(input.password) || input.password.length < 8) return res.status(422).json(error('password', 'must be at least 8 characters'));
  if (input.username.length > 80) return res.status(422).json(error('username', 'is too long'));

  const passwordHash = await bcrypt.hash(input.password, 10);
  try {
    const { rows } = await pool.query(
      `INSERT INTO users (username, email, password_hash, bio, image)
       VALUES ($1, $2, $3, NULL, NULL)
       RETURNING *`,
      [input.username, input.email, passwordHash],
    );
    const user = rows[0];
    recordTestEmail(user.email, 'Welcome to Conduit', `Hello ${user.username}, welcome to the QA test app.`);
    return res.status(201).json({ user: userDto(user) });
  } catch (err) {
    if (err.code === '23505') return res.status(422).json(error('email or username', 'already exists'));
    throw err;
  }
});

app.post('/api/users/login', async (req, res) => {
  const input = req.body?.user ?? {};
  const { rows } = await pool.query('SELECT * FROM users WHERE email = $1', [input.email]);
  const user = rows[0];
  if (!user || !(await bcrypt.compare(input.password ?? '', user.password_hash))) {
    return res.status(403).json(error('email or password', 'is invalid'));
  }
  return res.json({ user: userDto(user) });
});

app.get('/api/user', authRequired, async (req, res) => {
  const user = await currentUser(req);
  return res.json({ user: userDto(user) });
});

app.put('/api/user', authRequired, async (req, res) => {
  const input = req.body?.user ?? {};
  const current = await currentUser(req);
  const passwordHash = input.password ? await bcrypt.hash(input.password, 10) : current.password_hash;
  const { rows } = await pool.query(
    `UPDATE users SET
       email = COALESCE($1, email),
       username = COALESCE($2, username),
       bio = COALESCE($3, bio),
       image = COALESCE($4, image),
       password_hash = $5,
       updated_at = NOW()
     WHERE id = $6
     RETURNING *`,
    [input.email, input.username, input.bio, input.image, passwordHash, req.userId],
  );
  return res.json({ user: userDto(rows[0]) });
});

app.get('/api/profiles/:username', optionalAuth, async (req, res) => {
  const { rows } = await pool.query('SELECT username, bio, image FROM users WHERE username = $1', [req.params.username]);
  if (!rows[0]) return res.status(404).json(error('profile', 'not found'));
  return res.json({ profile: profileDto(rows[0]) });
});

app.get('/api/articles', optionalAuth, async (req, res) => {
  const requestedLimit = Number(req.query.limit ?? 20);
  const requestedOffset = Number(req.query.offset ?? 0);
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 0), 100) : 20;
  const offset = Number.isFinite(requestedOffset) ? Math.max(requestedOffset, 0) : 0;
  const values = [];
  const where = [];

  if (req.query.author) {
    values.push(req.query.author);
    where.push(`u.username = $${values.length}`);
  }
  if (req.query.tag) {
    values.push(req.query.tag);
    where.push(`$${values.length} = ANY(a.tag_list)`);
  }
  if (req.query.favorited) {
    values.push(req.query.favorited);
    where.push(`a.id IN (SELECT f.article_id FROM favorites f JOIN users fu ON fu.id = f.user_id WHERE fu.username = $${values.length})`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const countResult = await pool.query(`SELECT COUNT(*)::int AS count FROM articles a JOIN users u ON u.id = a.author_id ${whereSql}`, values);
  values.push(limit, offset);
  const { rows } = await pool.query(
    `SELECT a.*, u.username AS author_username, u.bio AS author_bio, u.image AS author_image
     FROM articles a JOIN users u ON u.id = a.author_id
     ${whereSql}
     ORDER BY a.created_at DESC
     LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values,
  );
  const articles = await Promise.all(rows.map((row) => articleDto(row, req.userId)));
  return res.json({ articles, articlesCount: countResult.rows[0].count });
});

app.post('/api/articles', authRequired, async (req, res) => {
  const input = req.body?.article ?? {};
  if (!isNonEmptyString(input.title)) return res.status(422).json(error('title', 'is required'));
  if (!isNonEmptyString(input.description)) return res.status(422).json(error('description', 'is required'));
  if (!isNonEmptyString(input.body)) return res.status(422).json(error('body', 'is required'));
  if (input.title.length > 180) return res.status(422).json(error('title', 'is too long'));
  if (input.description.length > 500) return res.status(422).json(error('description', 'is too long'));
  if (input.body.length > 20_000) return res.status(422).json(error('body', 'is too long'));
  const slug = await uniqueSlug(input.title);
  const tagList = Array.isArray(input.tagList) ? input.tagList : [];

  const { rows } = await pool.query(
    `INSERT INTO articles (slug, title, description, body, tag_list, author_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [slug, input.title, input.description, input.body, tagList, req.userId],
  );
  const article = await findArticle(rows[0].slug);
  return res.status(201).json({ article: await articleDto(article, req.userId) });
});

app.get('/api/articles/:slug', optionalAuth, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  return res.json({ article: await articleDto(article, req.userId) });
});

app.put('/api/articles/:slug', authRequired, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  if (article.author_id !== req.userId) return res.status(403).json(error('article', 'cannot be changed by another user'));

  const input = req.body?.article ?? {};
  const newTitle = input.title ?? article.title;
  const newSlug = input.title && input.title !== article.title ? await uniqueSlug(newTitle) : article.slug;
  await pool.query(
    `UPDATE articles SET slug = $1, title = $2, description = $3, body = $4, tag_list = $5, updated_at = NOW()
     WHERE id = $6`,
    [newSlug, newTitle, input.description ?? article.description, input.body ?? article.body, input.tagList ?? article.tag_list, article.id],
  );
  const updated = await findArticle(newSlug);
  return res.json({ article: await articleDto(updated, req.userId) });
});

app.delete('/api/articles/:slug', authRequired, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  if (article.author_id !== req.userId) return res.status(403).json(error('article', 'cannot be deleted by another user'));
  await pool.query('DELETE FROM articles WHERE id = $1', [article.id]);
  return res.status(204).send();
});

app.post('/api/articles/:slug/favorite', authRequired, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  await pool.query('INSERT INTO favorites (user_id, article_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [req.userId, article.id]);
  const updated = await findArticle(req.params.slug);
  return res.json({ article: await articleDto(updated, req.userId) });
});

app.delete('/api/articles/:slug/favorite', authRequired, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  await pool.query('DELETE FROM favorites WHERE user_id = $1 AND article_id = $2', [req.userId, article.id]);
  const updated = await findArticle(req.params.slug);
  return res.json({ article: await articleDto(updated, req.userId) });
});

app.get('/api/articles/:slug/comments', optionalAuth, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  const { rows } = await pool.query(
    `SELECT c.*, u.username AS author_username, u.bio AS author_bio, u.image AS author_image
     FROM comments c JOIN users u ON u.id = c.author_id
     WHERE c.article_id = $1 ORDER BY c.created_at ASC`,
    [article.id],
  );
  return res.json({
    comments: rows.map((row) => ({
      id: row.id,
      createdAt: iso(row.created_at),
      updatedAt: iso(row.updated_at),
      body: row.body,
      author: profileDto({ username: row.author_username, bio: row.author_bio, image: row.author_image }),
    })),
  });
});

app.post('/api/articles/:slug/comments', authRequired, async (req, res) => {
  const article = await findArticle(req.params.slug);
  if (!article) return res.status(404).json(error('article', 'not found'));
  const body = req.body?.comment?.body;
  if (!isNonEmptyString(body)) return res.status(422).json(error('body', 'is required'));
  if (body.length > 5000) return res.status(422).json(error('body', 'is too long'));
  const { rows } = await pool.query(
    `INSERT INTO comments (article_id, author_id, body) VALUES ($1, $2, $3) RETURNING *`,
    [article.id, req.userId, body],
  );
  const user = await currentUser(req);
  return res.status(201).json({
    comment: {
      id: rows[0].id,
      createdAt: iso(rows[0].created_at),
      updatedAt: iso(rows[0].updated_at),
      body: rows[0].body,
      author: profileDto(user),
    },
  });
});

app.delete('/api/articles/:slug/comments/:id', authRequired, async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM comments WHERE id = $1', [req.params.id]);
  const comment = rows[0];
  if (!comment) return res.status(404).json(error('comment', 'not found'));
  if (comment.author_id !== req.userId) return res.status(403).json(error('comment', 'cannot be deleted by another user'));
  await pool.query('DELETE FROM comments WHERE id = $1', [req.params.id]);
  return res.status(204).send();
});

app.get('/api/tags', async (_req, res) => {
  const { rows } = await pool.query('SELECT DISTINCT unnest(tag_list) AS tag FROM articles ORDER BY tag ASC LIMIT 50');
  const tags = rows.map((row) => row.tag).filter(Boolean);
  return res.json({ tags: tags.length ? tags : ['playwright', 'qa', 'automation'] });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json(error('server', 'unexpected error'));
});

app.listen(port, () => console.log(`Conduit local API listening on ${port}`));
