// Ejercicio 21: Manipulación del DOM

// 1. Selecciona la caja (id="miCaja")
const miCaja = document.getElementById('miCaja');

// 2. Selecciona los botones
const btnColor = document.getElementById('btnColor');
const btnTexto = document.getElementById('btnTexto');
const btnAgregar = document.getElementById('btnAgregar');

// 3. Agrega funcionalidad al botón de color (click)
//    - Cambia el color de fondo de la caja

btnColor.addEventListener('click', function() {
    // Cambiamos el color de fondo a púrpura
    miCaja.style.backgroundColor = 'purple';

// 4. Agrega funcionalidad al botón de texto (click)
//    - Cambia el texto interno de la caja
 btnTexto.addEventListener('click', function() {
  // Cambiamos el texto de la caja
    miCaja.innerHTML = 'Hola JS';
// 5. Agrega funcionalidad al botón de agregar (click)
//    - Crea un nuevo elemento li
//    - Agrégalo a la lista ul
btnAgregar.addEventListener('click', function() {