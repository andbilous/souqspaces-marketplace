import * as Joi from 'joi';

export const validationSchema = Joi.object({
  APP_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  APP_PORT: Joi.number().integer().default(3000),
  APP_URL: Joi.string().uri().default('http://localhost:3000'),

  DATABASE_URL: Joi.string().uri().required(),

  REDIS_URL: Joi.string().uri().required(),

  JWT_ACCESS_TOKEN_SECRET: Joi.string().min(16).required(),
  JWT_ACCESS_TOKEN_EXPIRATION: Joi.string().default('900s'),
  JWT_REFRESH_TOKEN_SECRET: Joi.string().min(16).required(),
  JWT_REFRESH_TOKEN_EXPIRATION: Joi.string().default('7d'),

  AWS_S3_REGION: Joi.string().default('us-east-1'),
  AWS_S3_ACCESS_KEY_ID: Joi.string().allow(''),
  AWS_S3_SECRET_ACCESS_KEY: Joi.string().allow(''),
  AWS_S3_BUCKET: Joi.string().default('souqspaces-media'),
  AWS_S3_PUBLIC_URL_PREFIX: Joi.string().uri().allow(''),

  ADMIN_EMAIL: Joi.string().email({ tlds: { allow: false } }).required(),
  ADMIN_PASSWORD: Joi.string().min(8).required(),
  ADMIN_PHONE: Joi.string().allow(''),
  ADMIN_NAME: Joi.string().default('SouqSpaces Admin'),

  I18N_FALLBACK_LANGUAGE: Joi.string().default('en'),
});
