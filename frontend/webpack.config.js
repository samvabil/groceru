const path = require('path');

module.exports = {
  entry: './src/index.js', // Entry point for the app
  output: {
    path: path.resolve(__dirname, 'build'), // Output directory
    filename: 'bundle.js', // Name of the compiled JS file
    publicPath: '/', // Ensures SPA routing works correctly
  },
  mode: 'production', // Production build
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Transpile JS and JSX files
        exclude: /node_modules/,
        use: 'babel-loader',
      },
      {
        test: /\.(png|jpe?g|gif|svg|ico)$/, // Handle static assets
        type: 'asset/resource',
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'], // Resolve file extensions
  },
};
