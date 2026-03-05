document.getElementById("calculateBtn").addEventListener("click", function () {

    let input = document.getElementById("numberInput").value;

    if (input.trim() === "") {
        document.getElementById("result").innerHTML = "Please enter numbers.";
        return;
    }

    let numbers = input.split(",").map(function(num) {
        return Number(num.trim());
    });

    let sum = 0;
    let max = numbers[0];
    let min = numbers[0];

    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];

        if (numbers[i] > max) {
            max = numbers[i];
        }

        if (numbers[i] < min) {
            min = numbers[i];
        }
    }

    let average = sum / numbers.length;

    document.getElementById("result").innerHTML =
        "<p>Sum: " + sum + "</p>" +
        "<p>Average: " + average + "</p>" +
        "<p>Maximum: " + max + "</p>" +
        "<p>Minimum: " + min + "</p>";
});

document.getElementById("lastModified").textContent =
    document.lastModified;