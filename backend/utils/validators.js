
import { z } from 'zod';

export const registerSchema = z.object({
    name: z.string()
        .trim()
        .min(2, 'Name must contain at least 2 characters')
        .max(50, 'Name cannot exceed 50 characters'),

    email: z.string()
        .trim()
        .email('Please enter a valid email address')
        .transform(value => value.toLowerCase()),

    password: z.string()
        .min(8, 'Password must contain at least 8 characters')
        .max(72, 'Password is too long')
        .regex(/[A-Z]/, 'Password must contain an uppercase letter')
        .regex(/[a-z]/, 'Password must contain a lowercase letter')
        .regex(/[0-9]/, 'Password must contain a number'),

    confirmPassword: z.string()
}).refine(
    data => data.password === data.confirmPassword,
    {
        message: 'Passwords do not match',
        path: ['confirmPassword']
    }
);


export const loginSchema = z.object({
    email: z.string()
        .trim()
        .email('Please enter a valid email')
        .transform(value => value.toLowerCase()),

    password: z.string()
        .min(1, 'Password is required')
});

export const forgotPasswordSchema = z.object({
  email: z.string()
    .trim()
    .email('Please enter a valid email')
    .transform(value => value.toLowerCase())
});

export const resetPasswordSchema = z.object({
  token: z.string()
    .min(1, 'Reset token is required'),

  password: z.string()
    .min(8, 'Password must contain at least 8 characters')
    .max(72, 'Password is too long')
    .regex(/[A-Z]/, 'Password must contain an uppercase letter')
    .regex(/[a-z]/, 'Password must contain a lowercase letter')
    .regex(/[0-9]/, 'Password must contain a number'),

  confirmPassword: z.string()
}).refine(
  data => data.password === data.confirmPassword,
  {
    message: 'Passwords do not match',
    path: ['confirmPassword']
  }
);