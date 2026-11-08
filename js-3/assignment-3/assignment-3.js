let dogs = [];

for (let i = 0; i < 6; i++) {
    let name = prompt("Enter dog name:");
    dogs.push(name);
}

dogs.sort((a, b) => b.localeCompare(a));

let list = document.getElementById("dog-list");

for (let name of dogs) {
    let li = document.createElement("li");
    li.textContent = name;
    list.appendChild(li);
}
