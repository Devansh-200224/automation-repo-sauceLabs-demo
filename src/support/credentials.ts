/**
 * Resolves a login ROLE (the value in the test-data sheet's "Login Role"
 * column) to a username and password held in environment variables.
 *
 * Test cases and test data name roles, never credentials — so a sheet can be
 * shared freely and a generated script never carries a login value.
 */

export type LoginRole =
  | 'standard'
  | 'locked_out'
  | 'performance_glitch'
  | 'invalid_password'
  | 'blank_username'
  | 'blank_password';

export interface Credentials {
  readonly username: string;
  readonly password: string;
}

function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(
      `Missing environment variable ${key}. Copy .env.example to .env and fill it in.`
    );
  }
  return value;
}

export function credentialsFor(role: LoginRole): Credentials {
  switch (role) {
    case 'standard':
      return { username: required('SAUCE_USER_STANDARD'), password: required('SAUCE_PASSWORD') };
    case 'locked_out':
      return { username: required('SAUCE_USER_LOCKED_OUT'), password: required('SAUCE_PASSWORD') };
    case 'performance_glitch':
      return {
        username: required('SAUCE_USER_PERFORMANCE_GLITCH'),
        password: required('SAUCE_PASSWORD'),
      };
    case 'invalid_password':
      return {
        username: required('SAUCE_USER_STANDARD'),
        password: required('SAUCE_INVALID_PASSWORD'),
      };
    case 'blank_username':
      return { username: '', password: required('SAUCE_PASSWORD') };
    case 'blank_password':
      return { username: required('SAUCE_USER_STANDARD'), password: '' };
  }
}
