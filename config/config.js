const env = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET?.trim();
const mongoUri = process.env.MONGODB_URI?.trim();

if (env === 'production' && !jwtSecret) {
  throw new Error('JWT_SECRET must be set in production.');
}

if (env === 'production' && !mongoUri) {
  throw new Error('MONGODB_URI must be set in production.');
}

const config = {
  env,
  port: process.env.PORT || 3000,
  jwtSecret: jwtSecret || 'YOUR_secret_key',
  mongoUri: mongoUri || 'mongodb://127.0.0.1:27017/Portfolio',
};

export default config;