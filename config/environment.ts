/**
 * Environment settings. The application URL and every credential come from
 * environment variables (see .env.example) — never from a committed file and
 * never from a test-case sheet.
 */

export interface Environment {
  readonly baseUrl: string;
}

export const environment: Environment = {
  baseUrl: process.env.SAUCE_BASE_URL ?? 'https://www.saucedemo.com/',
};
