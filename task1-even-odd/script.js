function checkEvenOdd() {
    let number = Number(document.getElementById("numberInput").value);

    if (number % 2 === 0) {
        document.getElementById("result").innerText =
            number + " is an even number.";
    } else {
        document.getElementById("result").innerText =
            number + " is an odd number.";
    }
}