//  @ts-check

/** @type {import('prettier').Config & import('prettier-plugin-tailwindcss').PluginOptions } */
const configuration = {
  semi: true,
  singleQuote: true,
  trailingComma: 'none',
  quoteProps: 'as-needed',
  experimentalTernaries: true,
  singleAttributePerLine: true,
  htmlWhitespaceSensitivity: 'css',
  experimentalOperatorPosition: 'start',

  plugins: ['prettier-plugin-tailwindcss'],

  tailwindFunctions: ['cn', 'cva'],
  tailwindStylesheet: './src/styles.css'
};

export default configuration;
