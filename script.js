console.log("JavaScript is connected!");

const buttons = document.querySelectorAll(".timeline-button");
const items= document.querySelectorAll(".timeline-item");

console.log(buttons.length);
console.log(items.length);

buttons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        console.log(index); 
        
        items.forEach(function(item){
            items.style.display = "none";   
        });  
    });
});    

