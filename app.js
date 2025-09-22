/*
//Uso de elemento HTML sin funciones

//Añadiendo un titulo
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

//Añadiendo un parrafo
let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Elije un número del 1 al 10'
*/

//Creando una función sin parametros
/*
function asignarTextoElemento(){
    let titulo = document.querySelector('h1');
    titulo.innerHTML = 'Juego del número secreto';
}

asignarTextoElemento();  //llamando a la función 
*/

//Creando una función para añadir texto a n numero de elementos de HTML

//let numeroSecreto = generarNumeroSecreto();
//let intentos = 1;

let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
  //console.log(intentos);
  //console.log(typeof(numeroDeUsuario))
  //console.log(numeroSecreto);
  //console.log(typeof(numeroSecreto));
  //console.log(numeroDeUsuario); 
  //console.log(numeroDeUsuario === numeroSecreto);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos == 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } 
    else {
        //El usuario no acerto
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    
    /* Limpia la sección donde se ingresa el número, pero el de abajo es corto
    let valorCaja = document.querySelector('#valorUsuario');
    valorCaja.value = ''; */

    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
   /*misma tarea diferente declaración
    let numeroSecreto = Math.floor(Math.random()*10)+1;
    return numeroSecreto;   */
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1; 
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);

    //Si ya sorteamos todos los números 

    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya te sortearon todos los números posibles.')
    } else {
        //Si el numero generado està incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
                return generarNumeroSecreto();
        }   else {
                listaNumerosSorteados.push(numeroGenerado);
                return numeroGenerado
        } 
    }
}

// LLamando a la función e ingresando argumentos 

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Elije un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    return;
}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //indicar mensaje de intervalo de números
    //generar el número aleatorio
    //inicializar el número de intentos
    condicionesIniciales();
    //desabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();

