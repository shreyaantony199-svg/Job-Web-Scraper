import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || 'job_web_scraper_default_secret_key_2026_xyz',
  nodeEnv: process.env.NODE_ENV || 'development',
  adzunaAppId: process.env.ADZUNA_APP_ID || '',
  adzunaAppKey: process.env.ADZUNA_APP_KEY || '',
  cacheTtlMinutes: 15,
};

