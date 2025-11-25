module.exports = {
  default: {
    paths: ['./src/features/**/*.feature'],
    // paths: ['./src/features/Login.feature'],
    require: [
      './src/utils/cucumber-timeout.ts',
      './src/utils/playwright-timeout.ts',
      './src/step-definitions/**/*.ts',
      './src/step-definitions/hooks/hooks.ts',
    ],
    // tags: '@base or @smoke', // example with several tags
    tags: '@regression', // example with several tags
    format: [
      // 'pretty',
      'html:./reports/cucumber-report.html'
    ],
    requireModule: ['ts-node/esm'],
    language: "ru",
    parallel: 1,
    publish: false
  }
}
