module.exports = {
  default: {
    paths: ['./src/features/**/*.feature'],
    require: [
      './src/utils/cucumber-timeout.ts',
      './src/step-definitions/**/*.ts',
    ],
    format: ['pretty'],
    requireModule: ['ts-node/register']
  }
}
