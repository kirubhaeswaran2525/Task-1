// Welcome alert when the page loads
window.onload = function () {
    alert("Welcome to ShopEase - Your Professional E-Commerce Website!");
};

// Function for the Shop Now button
function showMessage() {
    alert("Thank you for visiting ShopEase! Happy Shopping!");
}
// Contact Form

document.getElementById("contactForm").addEventListener("submit", function(event){

event.preventDefault();

let name=document.getElementById("name").value;

let email=document.getElementById("email").value;

let message=document.getElementById("message").value;

if(name=="" || email=="" || message==""){

alert("Please fill all fields");

}

else{

alert("Message Sent Successfully");

this.reset();

}

});

// Shopping List

function addTask(){

let input=document.getElementById("taskInput");

let list=document.getElementById("taskList");

if(input.value==""){

alert("Enter Product Name");

return;

}

let li=document.createElement("li");

li.innerHTML=input.value+" <button onclick='this.parentElement.remove()'>Delete</button>";

list.appendChild(li);

input.value="";

}