// src/logic/validation.spec.js

import { validarRUT, validarEmail } from './validation.js';

describe("Pruebas de Lógica de Validación", function () {

  describe("Función validarRUT", function () {

    // --- TEST ARREGLADO ---
    it("debe validar un RUT correcto (con 0)", function () {
      // El RUT 19876543-k era inválido. El correcto es 19876543-0.
      expect(validarRUT("19876543-0")).toBe(true); 
    });

    it("debe validar un RUT correcto (numérico)", function () {
      expect(validarRUT("12345678-5")).toBe(true);
    });

    it("debe rechazar un RUT con dígito verificador incorrecto", function () {
      expect(validarRUT("12345678-9")).toBe(false);
    });

    it("debe rechazar un RUT con formato incorrecto", function () {
      expect(validarRUT("123456789")).toBe(false);
    });
  });

  describe("Función validarEmail", function () {
    // (Dejamos los tests de email como estaban)
    it("debe aceptar un email de duoc.cl", function () {
      expect(validarEmail("test@duoc.cl")).toBe(true);
    });

    it("debe rechazar un email de hotmail.com", function () {
      expect(validarEmail("test@hotmail.com")).toBe(false);
    });
  });

});