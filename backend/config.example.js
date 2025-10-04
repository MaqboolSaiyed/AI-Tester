module.exports = {
  // Server Configuration
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database Configuration
  mongodb: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-website-tester',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  },

  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET || 'your-super-secret-jwt-key-here',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  },

  // AI/ML Configuration
  ai: {
    openaiApiKey: process.env.OPENAI_API_KEY || 'your-openai-api-key-here',
    model: process.env.AI_MODEL || 'gpt-3.5-turbo'
  },

  // Web Scraping Configuration
  puppeteer: {
    headless: process.env.PUPPETEER_HEADLESS === 'true' || true,
    timeout: parseInt(process.env.PUPPETEER_TIMEOUT) || 30000
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    file: process.env.LOG_FILE || 'logs/app.log'
  }
};
