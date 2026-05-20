// =====================
// AOS Animation
// =====================

AOS.init();


// =====================
// Typing Effect
// =====================

const texts = [
  "MERN Stack Developer",
  "Frontend Developer",
  "Backend Learner",
  "Future Full Stack Engineer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

  if(count === texts.length){
    count = 0;
  }

  currentText = texts[count];

  letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if(letter.length === currentText.length){

    count++;
    index = 0;

  }

  setTimeout(type,150);

})();


// =====================
// Dark Mode
// =====================

const darkModeBtn = document.getElementById("darkModeBtn");

if(localStorage.getItem("theme") === "dark"){
  document.body.classList.add("dark");
}

darkModeBtn.addEventListener("click",()=>{

  document.body.classList.toggle("dark");

  if(document.body.classList.contains("dark")){
    localStorage.setItem("theme","dark");
  }else{
    localStorage.setItem("theme","light");
  }

});


// =====================
// Hamburger Menu
// =====================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("nav ul");

menuToggle.addEventListener("click",()=>{

  navLinks.classList.toggle("active");

});


// =====================
// Animated Counters
// =====================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target = +counter.getAttribute("data-target");

    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText = `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter,20);

    }else{

      counter.innerText = target;

    }

  };

  updateCounter();

});


// =====================
// GitHub Repository Fetch
// =====================

async function getRepos(){

  const response = await fetch(
    "https://api.github.com/users/PrabinPoudel55/repos"
  );

  const repos = await response.json();

  const repoContainer = document.getElementById("repoContainer");

  repos.slice(0,6).forEach(repo => {

    const div = document.createElement("div");

    div.classList.add("project-card");

    div.innerHTML = `
      <h3>${repo.name}</h3>

      <p>${repo.description || "No description available"}</p>

      <a href="${repo.html_url}" target="_blank">
        View Project
      </a>
    `;

    repoContainer.appendChild(div);

  });

}

getRepos();


// =====================
// Contact Form
// =====================

// Replace with your EmailJS Public Key
emailjs.init("lG0sipBIeOO9Wx8ni");

const form = document.getElementById("contactForm");

form.addEventListener("submit",(e)=>{

  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  if(name === "" || email === "" || message === ""){

    alert("Please fill all fields");
    return;

  }

  // Replace with your EmailJS IDs
  emailjs.send(
    "service_3ubwrga",
    "template_kpskhyz",
    {
      from_name:name,
      from_email:email,
      message:message
    }
  )

  .then(()=>{

    alert("Message Sent Successfully");

    form.reset();

  })

  .catch((error)=>{

    alert("Failed To Send Message");

    console.log(error);

  });

});