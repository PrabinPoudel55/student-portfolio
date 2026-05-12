const darkModeBtn = document.getElementById("darkModeBtn");

darkModeBtn.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

});

const form = document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  if(name === "" || email === ""){
    alert("Please fill all fields");
    return;
  }

  alert("Form Submitted Successfully");
});