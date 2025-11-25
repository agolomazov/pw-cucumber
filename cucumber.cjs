module.exports = {
  default: {
    paths: ['./src/features/**/*.feature'],
    // paths: ['./src/features/Login.feature'],
    require: [
      './src/utils/cucumber-timeout.ts',
      './src/utils/playwright-timeout.ts',
      './src/step-definitions/**/*.ts',
    ],
    tags: '@regression',
    format: [
      // 'pretty',
      'html:./reports/cucumber-report.html'
    ],
    requireModule: ['ts-node/register'],
    language: "ru",
    parallel: 1,
    publish: false
  }
}
