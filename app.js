let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
}
function verificarIntento() { 
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    console.log(intentos);
    
    if(numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el numero en ${intentos} ${intentos === 1 ? "vez" : "veces"}.`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if(numeroDeUsuario > numeroSecreto) {
        asignarTextoElemento("p", "El número secreto es menor");
    } else {
        asignarTextoElemento("p", "El número secreto es mayor");
    }
    intentos++;
    limpiarCaja();
    }
    return;
}
function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
  let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);
//si ya sorteamos todos los numeros 
  if (listaNumerosSorteados.length === numeroMaximo) {
    asignarTextoElemento("p", "Ya se sortearon todos los números posibles.");
  } else {
    //Si el numero generado esta incluido en la lista
  if (listaNumerosSorteados.includes(numeroGenerado)) {
    //llamar a la funcion de nuevo para generar otro numero
    return generarNumeroSecreto();
  } else {
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
  }
  }
}


function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Elige un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar la caja primero 
    limpiarCaja();
    //indicar mensaje de intervalo de numeros 
    // generar el numero aleatorio 
    //inicializar el numero de intentos 
    condicionesIniciales();
    //deshabilitar el boton del nuevo juego 
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    }

    condicionesIniciales();

