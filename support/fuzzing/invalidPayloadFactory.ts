export type InvalidCase = {
  name: string;
  payload: unknown;
  expectedStatus?: number[];
};

export const invalidEmailCases: InvalidCase[] = [
  { name: 'empty email', payload: '', expectedStatus: [400, 422] },
  { name: 'missing at sign', payload: 'not-an-email', expectedStatus: [400, 422] },
  { name: 'number email', payload: 123, expectedStatus: [400, 422] },
  { name: 'array email', payload: ['qa@example.com'], expectedStatus: [400, 422] },
  { name: 'very long email', payload: `${'a'.repeat(260)}@example.com`, expectedStatus: [400, 422] },
];

export const invalidArticlePayloads: InvalidCase[] = [
  { name: 'missing title', payload: { description: 'desc', body: 'body', tagList: [] }, expectedStatus: [400, 422] },
  { name: 'empty title', payload: { title: '', description: 'desc', body: 'body', tagList: [] }, expectedStatus: [400, 422] },
  { name: 'object title', payload: { title: { nested: true }, description: 'desc', body: 'body', tagList: [] }, expectedStatus: [400, 422] },
  { name: 'missing description', payload: { title: 'Title', body: 'body', tagList: [] }, expectedStatus: [400, 422] },
  { name: 'missing body', payload: { title: 'Title', description: 'desc', tagList: [] }, expectedStatus: [400, 422] },
  { name: 'non-array tagList', payload: { title: 'Title', description: 'desc', body: 'body', tagList: 'qa' }, expectedStatus: [200, 201, 400, 422] },
];

export const xssPayloads = [
  `<script>window.__xssTriggered = true</script>`,
  `\"><img src=x onerror=\"window.__xssTriggered=true\">`,
  `<svg onload=\"window.__xssTriggered=true\"></svg>`,
];

export const sqlLikePayloads = [
  `'; DROP TABLE articles; --`,
  `admin' OR '1'='1`,
  `../../../etc/passwd`,
];
