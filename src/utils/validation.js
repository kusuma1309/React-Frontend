// Browser-friendly email syntax based on the WHATWG HTML email address grammar.
// Indian users commonly use .in/.co.in as well as .com and other valid domains.
const EMAIL_PATTERN = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/;

export const EMAIL_FORMAT_MESSAGE = 'Use lowercase letters in a valid email address, for example name@example.com, name@example.in, or name@example.co.in.';

export const isValidEmail = (email) => {
  const value = email.trim();
  return value.length <= 254 && EMAIL_PATTERN.test(value);
};
