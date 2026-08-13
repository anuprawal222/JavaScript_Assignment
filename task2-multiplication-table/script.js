function generateTable() {
    let number = Number(document.getElementById("tableNumber").value);
    let result = "";

    for (let i = 1; i <= 10; i++) {
        result += number + " x " + i + " = " + (number * i) + "\n";
    }

    document.getElementById("tableResult").innerText = result;
}