// =========================================
// KRAK'N PORTFOLIO
// JavaScript for Acode
// =========================================


// =========================================
// MOBILE MENU
// =========================================

const menuButton =
    document.getElementById("menuButton");

const mobileMenu =
    document.getElementById("mobileMenu");


menuButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("show");

});


document
    .querySelectorAll("#mobileMenu a")
    .forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("show");

        });

    });



// =========================================
// PROJECTS
// =========================================

const projects = [

    {
        number: "01",
        category: "Web Development",
        title: "E-Commerce",
        description:
            "A premium shopping platform with a modern responsive interface."
    },

    {
        number: "02",
        category: "JavaScript",
        title: "Resume Builder",
        description:
            "A dynamic resume builder designed to make creating a CV easier."
    },

    {
        number: "03",
        category: "Portfolio",
        title: "KRAK'N",
        description:
            "A luxury personal portfolio built with a black and gold identity."
    }

];


const projectGrid =
    document.getElementById("projectGrid");


projects.forEach(project => {

    const card =
        document.createElement("article");


    card.className =
        "project-card reveal";


    card.innerHTML = `

        <div class="project-image">

            <div class="project-number">
                ${project.number}
            </div>

        </div>


        <div class="project-info">

            <div class="project-category">
                ${project.category}
            </div>

            <h3>
                ${project.title}
            </h3>

            <p>
                ${project.description}
            </p>

            <span
                class="project-link"
                data-project="${project.title}"
            >
                View Project →
            </span>

        </div>

    `;


    projectGrid.appendChild(card);

});



// =========================================
// PROJECT CLICK
// =========================================

document
    .querySelectorAll(".project-link")
    .forEach(button => {

        button.addEventListener("click", () => {

            const title =
                button.dataset.project;


            alert(
                title +
                "\n\nProject details will be connected to PostgreSQL later."
            );

        });

    });



// =========================================
// CONTACT FORM
// =========================================

const contactForm =
    document.getElementById("contactForm");


const formStatus =
    document.getElementById("formStatus");


contactForm.addEventListener("submit", event => {

    event.preventDefault();


    const name =
        document.getElementById("name")
        .value
        .trim();


    const email =
        document.getElementById("email")
        .value
        .trim();


    const message =
        document.getElementById("message")
        .value
        .trim();


    if (!name || !email || !message) {

        formStatus.textContent =
            "Please fill in all fields.";

        return;

    }


    /*
        Acode FRONTEND MODE

        The form currently doesn't send data
        to PostgreSQL.

        Later, you'll send the data to an API:

        fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                message
            })
        });

        The backend will then save it
        inside PostgreSQL.
    */


    formStatus.textContent =
        "Message received — database connection coming next.";

    contactForm.reset();

});



// =========================================
// CURRENT YEAR
// =========================================

document.getElementById("year")
    .textContent =
    new Date().getFullYear();



// =========================================
// SCROLL REVEAL
// =========================================

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target
                        .classList
                        .add("active");

                }

            });

        },
        {
            threshold: 0.1
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});



// =========================================
// GOLD CURSOR EFFECT
// =========================================

const cursorGlow =
    document.getElementById("cursorGlow");


document.addEventListener(
    "mousemove",
    event => {

        cursorGlow.style.left =
            event.clientX + "px";

        cursorGlow.style.top =
            event.clientY + "px";

    }
);