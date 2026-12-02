console.log("JavaScript is connected!");

const buttons = document.querySelectorAll(".timeline-button");
const items= document.querySelectorAll(".timeline-item");

//Hides the roadmap off the jump
items.forEach(function(item) {
    item.style.display = "none";
});

//Displays the first milestone automatically
items[0].style.display = "block";
buttons[0].classList.add('active');

console.log(buttons.length);
console.log(items.length);

//Creates the button funcionality on Career Page
buttons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        console.log(index); 
        buttons.forEach(function(button) {
        button.classList.remove("active");
    });
        //hides the cards
        items.forEach(function(item){
            item.style.display = "none";   
        });  
        
        //Shows the cards
        items[index].style.display = "block";

        //Highlights the selected button
        buttons[index].classList.add("active");
    });
});    
