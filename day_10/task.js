let input = document.querySelector("input[type='text']");
let addButton = document.querySelector("button");

let card1 = document.querySelector(".card1");
let card2 = document.querySelector(".card2");
let card3 = document.querySelector(".card3");

let total = 0;
let completed = 0;

addButton.addEventListener("click", function () {

    let task = input.value;

    if (task == "") {
        alert("Enter a task");
        return;
    }

    // Task banana
    let label = document.createElement("label");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + task));

    document.body.appendChild(label);
    document.body.appendChild(document.createElement("br"));

    total++;

    // Card 1
    card1.innerHTML = `
        <b>Total Task</b>
        <h2>${total}</h2>
    `;

    // Card 2
    card2.innerHTML = `
        <b>Completed</b>
        <h2>${completed}</h2>
    `;

    // Card 3
    card3.innerHTML = `
        <b>Pending</b>
        <h2>${total - completed}</h2>
    `;

    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            completed++;
        } else {
            completed--;
        }

        card2.innerHTML = `
            <b>Completed</b>
            <h2>${completed}</h2>
        `;

        card3.innerHTML = `
            <b>Pending</b>
            <h2>${total - completed}</h2>
        `;
    });

    input.value = "";
});