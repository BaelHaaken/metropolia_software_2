let numbers = [];

while (true) {
    let number = Number(prompt("Enter a number:"));

    if (numbers.includes(number)) {
        document.body.innerHTML += "<p>The number has already been given.</p>";
        break;
    }

    numbers.push(number);
}

numbers.sort((a, b) => a - b);

for (let number of numbers) {
    console.log(number);
}
