module.exports = {
  testEnvironment: 'node',
  testMatch: [
    '**/__tests__/**/*.js'
  ],
  collectCoverageFrom: [
    'controllers/**/*.js',
    'utils/**/*.js',
    '!**/node_modules/**'
  ],
  coverageDirectory: '../coverage'
};