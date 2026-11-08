let numbers = [];
let number;

do {
    number = Number(prompt("Enter a number (0 to stop):"));

    if (number !== 0) {
        numbers.push(number);
    }

} while (number !== 0);

numbers.sort((a, b) => b - a);

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}
