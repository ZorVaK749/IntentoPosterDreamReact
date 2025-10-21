// webpack.config.js
const HtmlWebpackPlugin = require('html-webpack-plugin');
const path = require('path');

module.exports = {
  mode: 'development',

  // 1. Punto de entrada
  entry: './src/index.js', 

  // 2. Dónde guardar el código "traducido"
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js'
  },

  // 3. Reglas del "traductor" (esto ya lo teníamos)
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader'
        }
      },
      {
        // Nueva regla para poder importar CSS
        test: /\.css$/,
        use: ['style-loader', 'css-loader']
      }
    ]
  },

  // 4. Configuración del Servidor
  devServer: {
    static: {
      directory: path.join(__dirname, 'dist'),
    },
    compress: true,
    port: 8080, // Abriremos la página en localhost:8080
    open: true // Abrirá el navegador automáticamente
  },

  // 5. Plugins (para crear el index.html)
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html' // Usa nuestra plantilla
    })
  ],

  resolve: {
    extensions: ['.js', '.jsx']
  }
};