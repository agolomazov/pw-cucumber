module.exports = {
  default: {
    paths: ['./src/features/**/*.feature'],
    // paths: ['./src/features/Login.feature'],
    require: [
      './src/utils/cucumber-timeout.ts',
      './src/step-definitions/**/*.ts',
    ],
    tags: '@regression',
    format: [
      // 'pretty',
      'html:./reports/cucumber-report.html'
    ],
    requireModule: ['ts-node/register'],
    language: "ru",
    parallel: 8,
    publish: false
  }
}
