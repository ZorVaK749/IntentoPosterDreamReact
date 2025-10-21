// karma.conf.js (¡AHORA ES .js!)
const webpackConfig = require('./webpack.config.js'); // <--- Apunta al .js

module.exports = function (config) {
  config.set({
    basePath: "",
    frameworks: ["jasmine"], 

    files: [
      "src/**/*.spec.js"
    ],
    
    preprocessors: {
      "src/**/*.spec.js": ["webpack"]
    },
    
    // Forzamos la carga de los plugins (LOS ADAPTADORES QUE FALTAN)
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-webpack')
    ],
    
    webpack: webpackConfig,
    webpackMiddleware: {
      stats: 'errors-only'
    },
    
    browsers: ["Chrome"],
    singleRun: false, 
    autoWatch: true, 
    reporters: ["progress"],
    colors: true,
    logLevel: config.LOG_INFO
  });
};