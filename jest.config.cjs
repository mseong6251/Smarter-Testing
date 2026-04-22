const { createDefaultEsmPreset } = require('ts-jest');

const { transform, extensionsToTreatAsEsm } = createDefaultEsmPreset();

/** @type {import('jest').Config} */
const config = {
  verbose: true,
  testEnvironment: 'node',
  transform,
  extensionsToTreatAsEsm,
  testEnvironment: '@circleci/jest-circleci-coverage/environment',
  reporters: ['default', '@circleci/jest-circleci-coverage/reporter'],
};

module.exports = config;