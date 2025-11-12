//  BLOQUE 1  //
// 1. Serie de Fibonacci
function fibonacci() {
  let n = parseInt(prompt("Ingrese cuántos términos de Fibonacci desea:"));
  let a = 0, b = 1, siguiente;

  console.log("Serie de Fibonacci:");
  for (let i = 0; i < n; i++) {
    console.log(a);
    siguiente = a + b;
    a = b;
    b = siguiente;
  }
}

// 2. Divisores de un número
function divisores() {
  let num = parseInt(prompt("Ingrese un número:"));
  console.log("Divisores de " + num + ":");
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      console.log(i);
    }
  }
}

// 3. Suma de divisores
function sumaDivisores() {
  let n3 = parseInt(prompt("Ingrese un número:"));
  let suma = 0;
  for (let i = 1; i <= n3; i++) {
    if (n3 % i === 0) suma += i;
  }
  console.log("La suma de los divisores de " + n3 + " es: " + suma);
}

// 4. Verificar si es número perfecto
function numeroPerfecto() {
  let n4 = parseInt(prompt("Ingrese un número:"));
  let suma4 = 0;
  for (let i = 1; i < n4; i++) {
    if (n4 % i === 0) suma4 += i;
  }
  if (suma4 === n4) console.log(n4 + " es un número perfecto.");
  else console.log(n4 + " no es un número perfecto.");
}

// 5. Verificar si es primo
function esPrimo() {
  let n5 = parseInt(prompt("Ingrese un número:"));
  let primo = true;
  if (n5 <= 1) primo = false;
  else {
    for (let i = 2; i < n5; i++) {
      if (n5 % i === 0) {
        primo = false;
        break;
      }
    }
  }
  if (primo) console.log(n5 + " es primo.");
  else console.log(n5 + " no es primo.");
}

// 6. Invertir los dígitos
function invertirNumero() {
  let n6 = parseInt(prompt("Ingrese un número:"));
  let invertido = 0;
  while (n6 > 0) {
    let dig = n6 % 10;
    invertido = invertido * 10 + dig;
    n6 = Math.floor(n6 / 10);
  }
  console.log("Número invertido: " + invertido);
}

// 7. Contar dígitos
function contarDigitos() {
  let n7 = parseInt(prompt("Ingrese un número:"));
  let contador = 0;
  while (n7 > 0) {
    n7 = Math.floor(n7 / 10);
    contador++;
  }
  console.log("Cantidad de dígitos: " + contador);
}

// 8. Factorial de un número
function factorial() {
  let n8 = parseInt(prompt("Ingrese un número:"));
  let fact = 1;
  for (let i = 1; i <= n8; i++) {
    fact *= i;
  }
  console.log(n8 + "! = " + fact);
}

// 9. Sumas sucesivas
function sumasSucesivas() {
  let numero = parseInt(prompt("Ingrese el número a sumar:"));
  let veces = parseInt(prompt("Ingrese cuántas veces sumarlo:"));
  let resultado = 0;
  for (let i = 0; i < veces; i++) resultado += numero;
  console.log("Resultado: " + resultado);
}

// 10. Restas sucesivas
function restasSucesivas() {
  let num10 = parseInt(prompt("Ingrese un número inicial:"));
  let valor = parseInt(prompt("Ingrese el valor a restar:"));
  while (num10 > valor) {
    num10 -= valor;
  }
  console.log("Resultado final: " + num10);
}