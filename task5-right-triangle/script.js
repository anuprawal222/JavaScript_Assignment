function printTriangle() {
    let n = Number(document.getElementById("triangleNumber").value);
    let result = "";

    for (let i = 1; i <= n; i++) {

        for (let j = 1; j <= i; j++) {
            result += "*";
        }

        result += "\n";
    }

    document.getElementById("triangleResult").innerText = result;
}