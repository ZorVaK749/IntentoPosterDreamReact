"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkposterdream"] = self["webpackChunkposterdream"] || []).push([["commons"],{

/***/ "./src/logic/validation.js":
/*!*********************************!*\
  !*** ./src/logic/validation.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   validarEmail: () => (/* binding */ validarEmail),\n/* harmony export */   validarRUT: () => (/* binding */ validarRUT)\n/* harmony export */ });\n// src/logic/validation.js\n\nfunction validarRUT(rut) {\n  if (!/^[0-9]+[-|‐]{1}[0-9kK]{1}$/.test(rut)) return false;\n  var tmp = rut.split('-');\n  var digv = tmp[1];\n  var cuerpo = tmp[0];\n  if (digv == 'K') digv = 'k';\n  var suma = 0;\n  var multiplo = 2;\n  for (var i = 1; i <= cuerpo.length; i++) {\n    var index = multiplo * cuerpo.charAt(cuerpo.length - i);\n    suma = suma + index;\n    if (multiplo < 7) multiplo += 1;else multiplo = 2;\n  }\n  var dvEsperado = 11 - suma % 11;\n  if (dvEsperado == 11) dvEsperado = '0';\n  if (dvEsperado == 10) dvEsperado = 'k';\n  return dvEsperado == digv;\n}\nfunction validarEmail(email) {\n  var regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  if (!regex.test(email)) return false;\n  var dominiosPermitidos = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com'];\n  var dominio = email.split('@')[1];\n  return dominiosPermitidos.includes(dominio);\n}\n\n//# sourceURL=webpack://posterdream/./src/logic/validation.js?\n}");

/***/ }),

/***/ "./src/logic/validation.spec.js":
/*!**************************************!*\
  !*** ./src/logic/validation.spec.js ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _validation_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./validation.js */ \"./src/logic/validation.js\");\n// src/logic/validation.spec.js\n\n\ndescribe(\"Pruebas de Lógica de Validación\", function () {\n  describe(\"Función validarRUT\", function () {\n    // --- TEST ARREGLADO ---\n    it(\"debe validar un RUT correcto (con 0)\", function () {\n      // El RUT 19876543-k era inválido. El correcto es 19876543-0.\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarRUT)(\"19876543-0\")).toBe(true);\n    });\n    it(\"debe validar un RUT correcto (numérico)\", function () {\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarRUT)(\"12345678-5\")).toBe(true);\n    });\n    it(\"debe rechazar un RUT con dígito verificador incorrecto\", function () {\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarRUT)(\"12345678-9\")).toBe(false);\n    });\n    it(\"debe rechazar un RUT con formato incorrecto\", function () {\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarRUT)(\"123456789\")).toBe(false);\n    });\n  });\n  describe(\"Función validarEmail\", function () {\n    // (Dejamos los tests de email como estaban)\n    it(\"debe aceptar un email de duoc.cl\", function () {\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarEmail)(\"test@duoc.cl\")).toBe(true);\n    });\n    it(\"debe rechazar un email de hotmail.com\", function () {\n      expect((0,_validation_js__WEBPACK_IMPORTED_MODULE_0__.validarEmail)(\"test@hotmail.com\")).toBe(false);\n    });\n  });\n});\n\n//# sourceURL=webpack://posterdream/./src/logic/validation.spec.js?\n}");

/***/ })

}]);