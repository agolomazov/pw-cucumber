module.exports = {
  default: {
    paths: ['./features/**/*.feature'],
    // paths: ['./src/features/Login.feature'],
    require: [
      './src/step-definitions/**/*.ts',
      './src/utils/cucumber-timeout.ts',
      './src/utils/playwright-timeout.ts',
      './src/step-definitions/**/*.ts',
      './src/hooks/hooks.ts',
      './src/world/CucumberWord.ts',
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
