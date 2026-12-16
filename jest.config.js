/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-native-async-storage/.*)|expo(nent)?|@expo(nent)?/.*|react-navigation|@react-navigation/.*|react-native-svg|lucide-react-native|react-native-paper|react-native-screens|react-native-safe-area-context|@reduxjs/toolkit|immer|react-redux)',
  ],
  // Icons don't affect behaviour, and Lucide's bundle is huge: swap in a tiny mock.
  moduleNameMapper: {
    '^lucide-react-native$': '<rootDir>/src/test-utils/lucideMock.js',
  },
  testTimeout: 15000,
  testPathIgnorePatterns: ['/node_modules/', '/test-utils/'],
};
