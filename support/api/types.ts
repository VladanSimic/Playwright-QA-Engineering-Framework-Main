export type ConduitUser = {
  email: string;
  token: string;
  username: string;
  bio: string | null;
  image: string | null;
};

export type ConduitProfile = {
  username: string;
  bio: string | null;
  image: string | null;
  following: boolean;
};

export type ConduitArticle = {
  slug: string;
  title: string;
  description: string;
  body: string;
  tagList: string[];
  createdAt: string;
  updatedAt: string;
  favorited: boolean;
  favoritesCount: number;
  author: ConduitProfile;
};

export type ConduitComment = {
  id: number;
  createdAt: string;
  updatedAt: string;
  body: string;
  author: ConduitProfile;
};

export type ApiErrorBody = {
  errors?: Record<string, string[]>;
};
