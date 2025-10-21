// src/logic/validation.js

export function validarRUT(rut) {
    if (!/^[0-9]+[-|‐]{1}[0-9kK]{1}$/.test(rut)) return false;
    let tmp = rut.split('-');
    let digv = tmp[1];
    let cuerpo = tmp[0];
    if (digv == 'K') digv = 'k';

    let suma = 0;
    let multiplo = 2;

    for(let i=1; i<=cuerpo.length; i++) {
        let index = multiplo * cuerpo.charAt(cuerpo.length - i);
        suma = suma + index;
        if(multiplo < 7) multiplo += 1;
        else multiplo = 2;
    }

    let dvEsperado = 11 - (suma % 11);
    if (dvEsperado == 11) dvEsperado = '0';
    if (dvEsperado == 10) dvEsperado = 'k';

    return dvEsperado == digv;
}

export function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email)) return false;

    const dominiosPermitidos = ['duoc.cl', 'profesor.duoc.cl', 'gmail.com'];
    const dominio = email.split('@')[1];
    return dominiosPermitidos.includes(dominio);
}