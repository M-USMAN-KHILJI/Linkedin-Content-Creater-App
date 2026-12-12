import authReducer, {
  clearPasswordResetState,
  setOtpVerified,
  setResetEmail,
} from '../src/store/slices/authSlice';
import {
  forgotPasswordSchema,
  loginSchema,
  otpSchema,
  resetPasswordSchema,
  signUpSchema,
  validateField,
  validateWithSchema,
} from '../src/utils/authValidation';

describe('authValidation', () => {
  describe('loginSchema', () => {
    it('requires email and password', () => {
      const result = validateWithSchema(loginSchema, {
        email: '   ',
        password: '',
      });
      expect(result.success).toBe(false);
      expect(result.errors.email).toBe('Email address is required');
      expect(result.errors.password).toBe('Password is required');
    });

    it('rejects invalid email and short password', () => {
      const result = validateWithSchema(loginSchema, {
        email: 'not-an-email',
        password: '123',
      });
      expect(result.success).toBe(false);
      expect(result.errors.email).toBe('Please enter a valid email address');
      expect(result.errors.password).toBe(
        'Password must be at least 6 characters',
      );
    });

    it('accepts valid trimmed credentials', () => {
      const result = validateWithSchema(loginSchema, {
        email: '  user@example.com ',
        password: 'secret123',
      });
      expect(result.success).toBe(true);
      expect(result.data.email).toBe('user@example.com');
    });
  });

  describe('signUpSchema', () => {
    it('validates full name, strong password, and matching confirmation', () => {
      const result = validateWithSchema(signUpSchema, {
        fullName: 'A',
        email: 'bad',
        password: 'weak',
        confirmPassword: 'different',
      });
      expect(result.success).toBe(false);
      expect(result.errors.fullName).toBe(
        'Full name must be at least 2 characters',
      );
      expect(result.errors.email).toBe('Please enter a valid email address');
      expect(result.errors.password).toBe(
        'Password must be at least 8 characters',
      );
      expect(result.errors.confirmPassword).toBe('Passwords do not match');
    });

    it('accepts valid signup input', () => {
      const result = validateWithSchema(signUpSchema, {
        fullName: "Jane O'Connor",
        email: 'jane@example.com',
        password: 'Password1',
        confirmPassword: 'Password1',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('forgotPasswordSchema', () => {
    it('validates email field cleanly', () => {
      expect(
        validateField(forgotPasswordSchema, { email: '' }, 'email'),
      ).toBe('Email address is required');
      expect(
        validateField(
          forgotPasswordSchema,
          { email: 'user@example.com' },
          'email',
        ),
      ).toBe('');
    });
  });

  describe('resetPasswordSchema', () => {
    it('requires strong password and matching confirmation', () => {
      const result = validateWithSchema(resetPasswordSchema, {
        newPassword: 'weak',
        confirmPassword: 'other',
      });
      expect(result.success).toBe(false);
      expect(result.errors.newPassword).toBe(
        'Password must be at least 8 characters',
      );
      expect(result.errors.confirmPassword).toBe('Passwords do not match');
    });

    it('accepts valid matching newPassword and confirmPassword', () => {
      const result = validateWithSchema(resetPasswordSchema, {
        newPassword: 'NewPassword1',
        confirmPassword: 'NewPassword1',
      });
      expect(result.success).toBe(true);
    });
  });

  describe('otpSchema', () => {
    it('requires a 6-digit numeric code', () => {
      expect(validateWithSchema(otpSchema, { otp: '' }).errors.otp).toBe(
        'Verification code is required',
      );
      expect(validateWithSchema(otpSchema, { otp: '123' }).errors.otp).toBe(
        'Please enter the 6-digit verification code',
      );
      expect(validateWithSchema(otpSchema, { otp: '123456' }).success).toBe(
        true,
      );
    });
  });

  describe('authSlice', () => {
    it('stores resetEmail, tracks otpVerified, and clears reset state', () => {
      let state = authReducer(undefined, setResetEmail('  user@example.com '));
      expect(state.resetEmail).toBe('user@example.com');
      expect(state.otpVerified).toBe(false);

      state = authReducer(state, setOtpVerified(true));
      expect(state.otpVerified).toBe(true);

      state = authReducer(state, clearPasswordResetState());
      expect(state.resetEmail).toBe('');
      expect(state.otpVerified).toBe(false);
    });
  });
});
