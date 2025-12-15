module.exports = {
  // Uncomment this when you begin testing w/in-memory database
  // preset: '@shelf/jest-mongodb',
  testEnvironment: 'node',
  mongodbMemoryServerOptions: {
    binary: {
      version: '7.0.3',
      skipMD5: true,
    },
    instance: {
      dbName: 'jest',
    },
    // autoStart: true  ← either add this...
    // or just delete the autoStart line so it defaults to true
  },
  mongoURLEnvName: 'MONGODB_URI',
};
