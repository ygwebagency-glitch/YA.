export interface LoginFields {
  email: string;
  password: string;
  rememberDevice: boolean;
}

export interface LoginErrors {
  email?: string;
  password?: string;
}

export function validateLogin(
  fields: LoginFields
): LoginErrors {
  const errors: LoginErrors = {};

  const email = fields.email.trim();

  if (!email) {
    errors.email = "Enter your email address.";
  } else if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.password) {
    errors.password = "Enter your password.";
  } else if (fields.password.length > 128) {
    errors.password = "Password is too long.";
  }

  return errors;
}