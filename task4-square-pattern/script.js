function printSquare() {
    let n = Number(document.getElementById("squareNumber").value);
    let result = "";

    for (let i = 1; i <= n; i++) {

        for (let j = 1; j <= n; j++) {
            result += "*";
        }

        result += "\n";
    }

    document.getElementById("squareResult").innerText = result;
}