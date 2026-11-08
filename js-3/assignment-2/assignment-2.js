let participants = [];

let amount = Number(prompt("How many participants?"));

for (let i = 0; i < amount; i++) {
    let name = prompt("Enter participant name:");
    participants.push(name);
}

participants.sort((a, b) => a.localeCompare(b));

let list = document.getElementById("participant-list");

for (let name of participants) {
    let li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
}
