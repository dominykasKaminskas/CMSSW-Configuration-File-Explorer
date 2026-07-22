const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');
const { PyodidePlugin } = require("@pyodide/webpack-plugin");

module.exports = {
  mode: 'development',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'), // Ensures build files explicitly land in /dist
    filename: 'bundle.js',
    publicPath: 'auto',                   // Fixes GitHub Pages subfolder asset paths
    clean: true,                          // Cleans old build files from /dist automatically
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
  },
  plugins: [
    new PyodidePlugin(),
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    port: 3000,
    hot: true,
    open: true,
  },
};