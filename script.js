const roles = [

    "Aspiring Software Developer",

    "Web Developer",

    "Java Programmer",

    "Technology Enthusiast"

];

let role = 0;
let char = 0;

function typeEffect(){

    const text =
    document.getElementById("typing-text");

    if(char < roles[role].length){

        text.innerHTML +=
        roles[role].charAt(char);

        char++;

        setTimeout(typeEffect,100);

    }else{

        setTimeout(() => {

            text.innerHTML = "";

            char = 0;

            role =
            (role + 1) % roles.length;

            typeEffect();

        },1500);
    }
}

window.onload = typeEffect;

/* DARK MODE */

const toggle =
document.getElementById("themeToggle");

toggle.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

});
const counters =
document.querySelectorAll('.counter');

counters.forEach(counter => {

    const updateCounter = () => {

        const target =
        +counter.getAttribute('data-target');

        const count =
        +counter.innerText;

        const increment =
        target / 100;

        if(count < target){

            counter.innerText =
            Math.ceil(count + increment);

            setTimeout(updateCounter,20);

        } else {

            counter.innerText = target;
        }
    };

    updateCounter();
});
const skillBars =
document.querySelectorAll(".progress-bar");

window.addEventListener("load", () => {

    document.querySelector(".html").style.width = "90%";

    document.querySelector(".css").style.width = "85%";

    document.querySelector(".js").style.width = "75%";

    document.querySelector(".java").style.width = "80%";

    document.querySelector(".sql").style.width = "70%";

});
function showProject(project){

    const modal =
    document.getElementById("projectModal");

    const title =
    document.getElementById("modalTitle");

    const text =
    document.getElementById("modalText");

    if(project === "SmartAssist AI Chatbot"){

        title.innerHTML =
        "🤖 SmartAssist AI Chatbot";

        text.innerHTML =
        "An AI-powered desktop chatbot developed using Java Swing, OOP concepts, and File Handling. It interacts with users through a graphical interface and provides intelligent responses.";

    }

    else if(project === "Personal Portfolio Website"){

        title.innerHTML =
        "🌐 Personal Portfolio Website";

        text.innerHTML =
        "A fully responsive portfolio website built using HTML, CSS, and JavaScript. It showcases skills, certifications, projects, achievements, and career goals with a modern design.";

    }

    else if(project === "Student Performance Tracker"){

        title.innerHTML =
        "📊 Student Performance Tracker";

        text.innerHTML =
        "An ongoing web application that helps students track academic performance, monitor study goals, and visualize progress using charts and dashboards.";

    }

    modal.style.display = "block";
}

function closeModal(){

    document.getElementById(
        "projectModal"
    ).style.display = "none";
}

/* Close modal when clicking outside */

window.onclick = function(event){

    const modal =
    document.getElementById("projectModal");

    if(event.target === modal){

        modal.style.display = "none";
    }
}
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("messageError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    const name =
    document.getElementById("name").value.trim();

    const email =
    document.getElementById("email").value.trim();

    const message =
    document.getElementById("message").value.trim();

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /* Name Validation */

    if(name === ""){

        document.getElementById("nameError")
        .innerText = "Name is required";

        valid = false;

    } else if(name.length < 3){

        document.getElementById("nameError")
        .innerText = "Name must be at least 3 characters";

        valid = false;
    }

    /* Email Validation */

    if(email === ""){

        document.getElementById("emailError")
        .innerText = "Email is required";

        valid = false;

    } else if(!emailPattern.test(email)){

        document.getElementById("emailError")
        .innerText = "Enter a valid email address";

        valid = false;
    }

    /* Message Validation */

    if(message === ""){

        document.getElementById("messageError")
        .innerText = "Message is required";

        valid = false;

    } else if(message.length < 10){

        document.getElementById("messageError")
        .innerText = "Message should contain at least 10 characters";

        valid = false;
    }

    /* Success */

    if(valid){

        const successMsg =
        document.getElementById("successMsg");

        successMsg.innerText =
        "✅ Thank you! Your message has been sent successfully.";

        successMsg.style.color = "green";
        successMsg.style.fontWeight = "600";

        form.reset();
    }

});