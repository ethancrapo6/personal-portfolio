console.log("JavaScript is connected!");
const buttons = document.querySelectorAll(".timeline-button");
const items= document.querySelectorAll(".timeline-item");

console.log(buttons.length);
console.log(items.length);

buttons[0].addEventListener("click", function() {
    console.log("First button clicked!");
});

