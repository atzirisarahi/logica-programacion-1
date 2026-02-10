// Función principal para iniciar la lógica
function iniciarOrdenamiento() {
    // 1. Solicitar números
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));
    let num3 = Number(prompt("Ingresa el tercer número:"));

    // Seleccionamos el contenedor del HTML (DOM)
    const contenedor = document.getElementById("resultados");

    // 2. Verificar si son números válidos
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        console.error("Entrada no válida.");
        contenedor.innerHTML = "<p style='color:red;'>Error: Por favor ingresa números válidos.</p>";
        return;
    }

    // 3. Identificar si todos son iguales
    if (num1 === num2 && num2 === num3) {
        const msgIguales = `Los números son iguales: ${num1}, ${num2}, ${num3}`;
        console.log(msgIguales);
        contenedor.innerHTML = `<p>${msgIguales}</p>`;
        return;
    }

    // 4. Lógica de ordenamiento
    let numeros = [num1, num2, num3];
    let mayorAMenor = [...numeros].sort((a, b) => b - a);
    let menorAMayor = [...numeros].sort((a, b) => a - b);

    let mayor = mayorAMenor[0];
    let centro = mayorAMenor[1];
    let menor = mayorAMenor[2];

    // 5. Imprimir resultados en CONSOLA
    console.log("Número Mayor: " + mayor);
    console.log("Número Centro: " + centro);
    console.log("Número Menor: " + menor);
    console.log("Orden Mayor a Menor: " + mayorAMenor.join(", "));
    console.log("Orden Menor a Mayor: " + menorAMayor.join(", "));

    // 6. Imprimir resultados en el DOM (HTML)
    contenedor.innerHTML = `
        <div style="background: #f4f4f4; padding: 20px; border-radius: 8px;">
            <h3>Análisis de Números:</h3>
            <p><strong>Mayor:</strong> ${mayor}</p>
            <p><strong>Centro:</strong> ${centro}</p>
            <p><strong>Menor:</strong> ${menor}</p>
            <hr>
            <p><strong>Lista Mayor a Menor:</strong> ${mayorAMenor.join(", ")}</p>
            <p><strong>Lista Menor a Mayor:</strong> ${menorAMayor.join(", ")}</p>
        </div>
    `;
}

// Ejecutar la función
iniciarOrdenamiento();