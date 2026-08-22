import { isValidEmail, validateCredentials } from './credentials.util';

describe('credentials.util', () => {
  it('accepts a well-formed email', () => {
    expect(isValidEmail('someone@company.com')).toBe(true);
  });

  it('rejects emails without a domain or an @', () => {
    expect(isValidEmail('someone@company')).toBe(false);
    expect(isValidEmail('someone.company.com')).toBe(false);
  });

  it('reports missing fields first', () => {
    expect(validateCredentials({ email: '', password: 'hunter2' })).toBe(
      'Email and password are required.',
    );
    expect(validateCredentials({ email: 'someone@company.com', password: '' })).toBe(
      'Email and password are required.',
    );
  });

  it('reports a malformed email once both fields are present', () => {
    expect(validateCredentials({ email: 'nope', password: 'hunter2' })).toBe(
      'Enter a valid email address.',
    );
  });

  it('returns null for a valid pair', () => {
    expect(validateCredentials({ email: 'someone@company.com', password: 'hunter2' })).toBeNull();
  });
});
