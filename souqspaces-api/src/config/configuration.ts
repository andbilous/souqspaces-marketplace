const parseNumber = (value: string | undefined, fallback: number): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export default () => ({
  app: {
    env: process.env.APP_ENV ?? 'development',
    port: parseInt(process.env.APP_PORT ?? '3000', 10),
    url: process.env.APP_URL ?? 'http://localhost:3000',
  },
  database: {
    url:
      process.env.DATABASE_URL ??
      'postgresql://postgres:postgres@localhost:5432/souqspaces?schema=public',
  },
  redis: {
    url: process.env.REDIS_URL ?? 'redis://localhost:6379',
  },
  jwt: {
    accessToken: {
      secret: process.env.JWT_ACCESS_TOKEN_SECRET ?? 'changemeaccess',
      expiresIn: parseNumber(process.env.JWT_ACCESS_TOKEN_EXPIRATION, 900),
    },
    refreshToken: {
      secret: process.env.JWT_REFRESH_TOKEN_SECRET ?? 'changemerefresh',
      expiresIn: parseNumber(process.env.JWT_REFRESH_TOKEN_EXPIRATION, 60 * 60 * 24 * 7),
    },
  },
  s3: {
    region: process.env.AWS_S3_REGION ?? 'us-east-1',
    accessKeyId: process.env.AWS_S3_ACCESS_KEY_ID ?? '',
    secretAccessKey: process.env.AWS_S3_SECRET_ACCESS_KEY ?? '',
    bucket: process.env.AWS_S3_BUCKET ?? 'souqspaces-media',
    publicUrlPrefix:
      process.env.AWS_S3_PUBLIC_URL_PREFIX ??
      'https://souqspaces-media.s3.amazonaws.com/',
  },
  admin: {
    email: process.env.ADMIN_EMAIL ?? 'admin@souqspaces.test',
    password: process.env.ADMIN_PASSWORD ?? 'Admin123!',
    phone: process.env.ADMIN_PHONE ?? '+96800000000',
    name: process.env.ADMIN_NAME ?? 'SouqSpaces Admin',
  },
  i18n: {
    fallbackLanguage: process.env.I18N_FALLBACK_LANGUAGE ?? 'en',
  },
});
