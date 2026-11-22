import { test, expect } from '@playwright/test';
import { HttpClient } from '../../src/http/http-client';
import {
  type GetUserResponse,
  usersEndpoints,
} from '../../src/api/templates/users.template';

test.describe('Users API', () => {
  test('gets a user successfully within five seconds', async () => {
    const client = new HttpClient({
      baseURL: process.env.API_BASE_URL ?? 'https://reqres.in',
    });
    const startTime = Date.now();
    const response = await client.get<GetUserResponse>(
      usersEndpoints.getUser(2),
    );
    const executionTime = Date.now() - startTime;

    expect(response.status).toBe(200);
    expect(response.data).toBeDefined();
    expect(response.data).not.toEqual({});
    expect(Object.keys(response.data)).not.toHaveLength(0);
    expect(executionTime).toBeLessThanOrEqual(5_000);
  });
});
