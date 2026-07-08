import { expect, type APIResponse } from '@playwright/test';
import type { z } from 'zod';

export async function expectResponseMatchesSchema<T extends z.ZodTypeAny>(
  response: APIResponse,
  schema: T,
  message: string,
): Promise<z.infer<T>> {
  await expect(response, message).toBeOK();
  const json = await response.json();
  const result = schema.safeParse(json);

  expect(result.success, `${message}: response should match schema. Body: ${JSON.stringify(json, null, 2)}`).toBe(true);
  if (!result.success) {
    throw new Error(result.error.message);
  }

  return result.data;
}
