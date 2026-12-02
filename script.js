console.log("JavaScript is connected!");

const buttons = document.querySelectorAll(".timeline-button");
const items= document.querySelectorAll(".timeline-item");

console.log(buttons.length);
console.log(items.length);

//Creates the button funcionality on Career Page
buttons.forEach(function(button, index) {
    button.addEventListener("click", function() {
        console.log(index); 
        
        //hides the cards
        items.forEach(function(item){
            item.style.display = "none";   
        });  
        
        //Shows the cards
        items[index].style.display = "block";
    });
});    

