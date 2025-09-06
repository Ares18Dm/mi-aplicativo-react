import React, { useState } from "react";

function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [resultado, setResultado] = useState(null);

    const calcular = (operacion) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);
    if (isNaN(n1) || isNaN(n2)) {
        alert("Ingrese números válidos");
        return;
    }
    switch (operacion) {
        case "+":
        setResultado(n1 + n2);
        break;
        case "-":
        setResultado(n1 - n2);
        break;
        case "*":
        setResultado(n1 * n2);
        break;
        case "/":
        setResultado(n2 !== 0 ? n1 / n2 : "No se puede dividir entre 0");
        break;
        default:
        break;
    }
    };

    return (
    <div>
        <h2>Calculadora</h2>
        <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="Número 1"
        />
        <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Número 2"
        />
        <br />
        <button onClick={() => calcular("+")}>+</button>
        <button onClick={() => calcular("-")}>-</button>
        <button onClick={() => calcular("*")}>*</button>
        <button onClick={() => calcular("/")}>/</button>
        <h3>Resultado: {resultado}</h3>
    </div>
    );
}

export default Calculator;