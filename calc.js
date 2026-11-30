function calculate() {
    const n1 = parseFloat(document.getElementById("n1").value) || 0;
    const n2 = parseFloat(document.getElementById("n2").value) || 0;
    const op = document.getElementById("op").value;
    let result;

    switch (op) {
        case "+":
            result = n1 + n2;
            break;
        case "-":
            result = n1 - n2;
            break;
        case "*":
            result = n1 * n2;
            break;
        case "/":
            result = n2 !==0 ? (n1 / n2).toFixed(2).replace(/\.00$/,"") : "Error";
            break;
    }
    document.getElementById("res").textContent = result;
}