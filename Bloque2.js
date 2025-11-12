// BLOQUE 2 //
// 1. Serie de Fibonacci para varios valores
function fibonacciLista() {
  let n_valores = [5, 8, 10];
  for (let n of n_valores) {
    let a = 0, b = 1, siguiente;
    let serie = [];
    for (let i = 0; i < n; i++) {
      serie.push(a);
      siguiente = a + b;
      a = b;
      b = siguiente;
    }
    console.log("Fibonacci(" + n + "): " + serie.join(", "));
  }
}

// 2. Divisores de varios números
function divisoresLista() {
  let numeros = [6, 10, 15];
  for (let num of numeros) {
    let divisores = [];
    for (let i = 1; i <= num; i++) {
      if (num % i === 0) divisores.push(i);
    }
    console.log(num + " → " + divisores.join(", "));
  }
}

// 3. Suma de divisores de varios números
function sumaDivisoresLista() {
  let nums = [6, 12, 28];
  for (let n of nums) {
    let suma = 0;
    for (let i = 1; i <= n; i++) {
      if (n % i === 0) suma += i;
    }
    console.log(n + " → " + suma);
  }
}

// 4. Números perfectos en una lista
function numerosPerfectosLista() {
  let numeros = [6, 10, 28, 30];
  let perfectos = [];
  for (let n of numeros) {
    let suma = 0;
    for (let i = 1; i < n; i++) {
      if (n % i === 0) suma += i;
    }
    if (suma === n) perfectos.push(n);
  }
  console.log("Números perfectos: " + perfectos.join(", "));
}

// 5. Números primos en una lista
function primosLista() {
  let numeros = [5, 6, 7, 8, 11];
  let primos = [];
  for (let n of numeros) {
    let primo = true;
    if (n <= 1) primo = false;
    else {
      for (let i = 2; i < n; i++) {
        if (n % i === 0) {
          primo = false;
          break;
        }
      }
    }
    if (primo) primos.push(n);
  }
  console.log("Primos: " + primos.join(", "));
}

// 6. Invertir varios números
function invertirLista() {
  let numeros = [123, 456, 780];
  for (let n of numeros) {
    let original = n;
    let invertido = 0;
    while (n > 0) {
      let dig = n % 10;
      invertido = invertido * 10 + dig;
      n = Math.floor(n / 10);
    }
    console.log(original + " → " + invertido);
  }
}

// 7. Contar dígitos de varios números
function contarDigitosLista() {
  let numeros = [45, 678, 12345];
  for (let n of numeros) {
    let contador = 0;
    let temp = n;
    while (temp > 0) {
      temp = Math.floor(temp / 10);
      contador++;
    }
    console.log(n + " → " + contador + " dígitos");
  }
}

// 8. Factorial de varios números
function factorialLista() {
  let numeros = [3, 4, 5];
  for (let n of numeros) {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
      fact *= i;
    }
    console.log(n + "! = " + fact);
  }
}

// 9. Sumas sucesivas en una lista
function sumasSucesivasLista() {
  let numeros = [2, 3, 4];
  let veces = 4;
  for (let n of numeros) {
    let resultado = 0;
    for (let i = 0; i < veces; i++) resultado += n;
    console.log(n + " × " + veces + " = " + resultado);
  }
}

// 10. Restas sucesivas en una lista
function restasSucesivasLista() {
  let numeros = [15, 22, 30];
  let valor_resta = 4;
  for (let n of numeros) {
    let contador = 0;
    let temp = n;
    while (temp > valor_resta) {
      temp -= valor_resta;
      contador++;
    }
    console.log(n + " → " + contador);
  }
}