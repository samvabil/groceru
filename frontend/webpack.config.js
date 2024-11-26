const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin'); // Ensure you have this if generating index.html

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'build'), // Ensure this path is correct
    filename: 'bundle.js',
    publicPath: '/', // Required for routing in React
  },
  mode: 'production',
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Process JavaScript and JSX files
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.(png|jpe?g|gif|svg|ico)$/, // Handle image files
        type: 'asset/resource',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'], // Automatically resolve these extensions
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html', // Template for generating index.html
    }),
  ],
};
