const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');
const PagesMetadata = require('./scripts/pages-metadata.cjs');

module.exports = merge(common, {
  mode: 'production',
  plugins: [new PagesMetadata()],
  // HtmlWebpackPlugin handles HTML. Preserve copied stylesheets and the redirect page.
  optimization: { minimize: { css: false, html: false } },
  devtool: false,
});
