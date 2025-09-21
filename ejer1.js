function result(form,event) {
    event.preventDefault();
    var monto = form.monto.value.trim();
    var result = parseFloat(monto);
    var inversion = ((result * 2) / 100)+ result;
    alert("Su inversion final de " + result + " sera: " + inversion.toFixed(4));
    return false;
}

function calculosueldo(form,event) {

    event.preventDefault();
    
    if (!fnlsueldo(form)){
        return false;
    }

    var sueldo = form.sueldo.value.trim();
    var sueld = parseFloat(sueldo);
    var venta1 = form.venta1.value.trim();
    var vent1 = parseFloat(venta1);
    var comvent1 = (vent1 * 10) / 100;
    var venta2 = form.venta2.value.trim();
    var vent2 = parseFloat(venta2);
    var comvent2 = (vent2 * 10) / 100;
    var venta3 = form.venta3.value.trim();
    var vent3 = parseFloat(venta3);
    var comvent3 = (vent3 * 10) / 100;
    var totalventas = vent1 + vent2 + vent3;
    var sueldofinal = sueld + comvent1 + comvent2 + comvent3;
    alert("Su sueldo final de " + sueld + " mas comisiones de ventas por un total de " + totalventas + " sera: " + sueldofinal.toFixed(4));
    return false;
}
function fnlsueldo(form,event) {
    // Validar nombre
    var sueldo = form.sueldo.value.trim();
    if (sueldo === "" || isNaN(sueldo) || sueldo < 0) {
        alert("Por favor, ingrese su sueldo basae.");
        return false;
    }

    // Validar venta1
    var venta1 = form.venta1.value.trim();
    if (venta1 === "" || isNaN(venta1) || venta1 < 0) {
        alert("Por favor, ingrese un numero positivo.");
        return false;
    }

    // Validar venta2
    var venta2 = form.venta2.value.trim();
    if (venta2 === "" || isNaN(venta2) || venta2 < 0) {
        alert("Por favor, ingrese un numero positivo.");
        return false;
    }

    // Validar venta3
    var venta3 = form.venta3.value.trim();
    if (venta3 === "" || isNaN(venta3) || venta3 < 0) {
        alert("Por favor, ingrese un numero positivo.");
        return false;
    }

    // Si todo es válido
    return true;
}

function compras(form,event) {
    event.preventDefault();
    var compra = form.compra.value.trim();
    var result = parseFloat(compra);
    var descuento = ((result * 15) / 100);
    var totalcompra = result - descuento;
    alert("Su compra de " + result + " tiene un descuento de: " + descuento.toFixed(2) + " y el total a pagar es: " + totalcompra.toFixed(2));
    return false;
}

function calfnl(form,event) {
    event.preventDefault();
    
    if (!fnlcal(form)){
        return false;
    }
    var parciales = form.parciales.value.trim();
    var parc = parseFloat(parciales);
    var examf = form.examf.value.trim();
    var exam = parseFloat(examf);
    var trabf = form.trabf.value.trim();
    var trab = parseFloat(trabf);
    var promfinal = (parc * 0.55) + (exam * 0.30) + (trab * 0.15);
    alert("Tu calificacion final es: " + promfinal.toFixed(2));
    return false;
}

function fnlcal(form,event) {
    // Validar parciales
    var parciales = form.parciales.value.trim();
    if (parciales === "" || isNaN(parciales) || parciales < 0 || parciales > 10) {
        alert("Por favor, ingrese un numero entre 0 y 10 de tu calificacion de los 3 parciales.");
        return false;
    }
    // Validar examf
    var examf = form.examf.value.trim();
    if (examf === "" || isNaN(examf) || examf < 0 || examf > 10) {
        alert("Por favor, ingrese un numero entre 0 y 10 de tu exam.");
        return false;
    }
    // Validar trabf
    var trabf = form.trabf.value.trim();
    if (trabf === "" || isNaN(trabf) || trabf < 0 || trabf > 10) {
        alert("Por favor, ingrese un numero entre 0 y 10 de tu trabajo final.");
        return false;
    }
    return true;
}

function edad(form,event) {
    event.preventDefault();
    if (!fnledad(form)){
        return false;
    }
    var nac = form.nac.value.trim();
    var nacimiento = parseInt(nac);
    var act = form.act.value.trim();
    var actual = parseInt(act);
    var edad = actual - nacimiento;
    alert("Tu edad es: " + edad + " años.");
    return false;
}
function fnledad(form,event) {
    // Validar año de nacimiento
    var nac = form.nac.value.trim();
    if (nac === "" || isNaN(nac) || nac <= 1900 || nac > 2024) {
        alert("Por favor, ingrese un año de nacimiento válido debe ser mayor a 1900.");
        return false;
    }
    return true;
}

function traducir() {
    const textarea = document.getElementById('palanum');
    const entrada = textarea.value.trim();
    
    if (entrada === '') {
        alert('Ingresa palabras separadas por comas.');
        return;
    }
    
    const resultado = palabrasANumeros(entrada);
    alert("Resultado: " + JSON.stringify(resultado));
}

function limpiar() {
    document.getElementById('palanum').value = '';
}

function palabrasANumeros(palabras) {
    const arrayPalabras = palabras.split(',').map(palabra => palabra.trim());
    
    const numeros = {
        "cero": 0, "uno": 1, "dos": 2, "tres": 3, "cuatro": 4,
        "cinco": 5, "seis": 6, "siete": 7, "ocho": 8, "nueve": 9
    };
    
    return arrayPalabras.map(palabra => {
        const palabraLimpia = palabra.toLowerCase();
        return numeros.hasOwnProperty(palabraLimpia) ? numeros[palabraLimpia] : -1;
    });
}

function pagadas(form,event) {
    event.preventDefault();
    if (!fnlhrs(form)){
        return false;
    }
    var hrs = form.hors.value.trim();
    var horas = parseInt(hrs);
    var pago = form.pago.value.trim();
    var pagohr = parseFloat(pago);
    var pagototal = 0;
    if (horas <= 40) {
        pagototal = horas * pagohr;
    } else {
        if (horas > 40 || horas <= 48) {
            pagototal = (40 * pagohr) + ((horas - 40) * (pagohr * 2));
        } 
        else 
        {
            pagototal = (40 * pagohr) + (8 * (pagohr * 2)) + ((horas - 48) * (pagohr * 3));
        }
    }
    alert("Tu pago total por " + horas + " horas trabajadas es: $" + pagototal.toFixed(2));
    return false;
}
function fnlhrs(form,event) {
    // Validar horas trabajadas
    var hrs = form.hors.value.trim();
    if (hrs === "" || isNaN(hrs) || hrs < 0) {
        alert("Por favor, ingrese un numero positivo de horas trabajadas.");
        return false;
    }
    return true;
}

function utilid(form,event) {
    event.preventDefault();
    if (!fnlaño(form)){
        return false;
    }
    var año = form.año.value.trim();
    var años = parseInt(año);
    var suel = form.suel.value.trim();
    var sueldo = parseFloat(suel);
    var utilidad = 0;
    if (años < 1) {
        utilidad = sueldo * 0.05;
    } else {
        if (años >= 1 || años <= 2) {
            utilidad = sueldo * 0.07;
        } else {
            if (años > 2 || años <= 5) {
                utilidad = sueldo * 0.10;
            } else {
                if (años > 5 || años <= 10) {
                    utilidad = sueldo * 0.15;
                } 
                else 
                {
                    utilidad = sueldo * 0.20;
                }
            }
        }
    }
    alert("Tu utilidad por " + años + " años trabajados es: $" + utilidad.toFixed(2));
    return false;
}
function fnlaño(form,event) {
    // Validar años trabajados
    var año = form.año.value.trim();
    if (año === "" || isNaN(año) || año < 0) {
        alert("Por favor, ingrese un numero positivo de años trabajados.");
        return false;
    }
    return true;
}

function eliminarScripts(html) {
    const regex = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
    return html.replace(regex, '');
}

function limpiarYMostrar() {
    const input = document.getElementById('htmlInput');
    const htmlOriginal = input.value;
    
    if (htmlOriginal.trim() === '') {
        alert('Por favor, introduce algún código HTML.');
        return;
    }
    
    const htmlLimpio = eliminarScripts(htmlOriginal);
    alert("HTML libre:\n" + htmlLimpio);
}