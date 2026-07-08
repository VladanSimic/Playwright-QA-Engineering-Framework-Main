import { expect } from '@playwright/test';
import type { ConduitArticle, ConduitUser } from '../api/types';

export function expectValidUser(user: ConduitUser): void {
  expect(user.email).toEqual(expect.any(String));
  expect(user.username).toEqual(expect.any(String));
  expect(user.token).toEqual(expect.any(String));
  expect(user.token.length).toBeGreaterThan(20);
}

export function expectValidArticle(article: ConduitArticle): void {
  expect(article.slug).toEqual(expect.any(String));
  expect(article.title).toEqual(expect.any(String));
  expect(article.description).toEqual(expect.any(String));
  expect(article.body).toEqual(expect.any(String));
  expect(Array.isArray(article.tagList)).toBe(true);
  expect(article.author.username).toEqual(expect.any(String));
}
