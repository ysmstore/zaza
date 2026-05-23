// DARK MODE

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    darkBtn.innerHTML = "☀️";
  } else {
    darkBtn.innerHTML = "🌙";
  }
});


// CONTACT FORM

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();

});


// BUTTON EFFECT

const orderBtn = document.querySelector(".order-btn");

orderBtn.addEventListener("click", () => {

  alert("Welcome To Urban Bites!");

});