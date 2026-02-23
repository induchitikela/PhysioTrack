/* eslint-env jest */
// Jest setup for React Navigation + Gesture Handler
// This keeps tests runnable without a native runtime.
require('react-native-gesture-handler/jestSetup');

jest.mock('react-native-screens', () => {
  const actual = jest.requireActual('react-native-screens');
  return {
    ...actual,
    enableScreens: jest.fn(),
  };
});

