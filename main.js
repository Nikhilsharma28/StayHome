
// Navbar Scroll Effect

let navbar = document.querySelector(".navbar");
let hero = document.querySelector(".mainBackground");

window.addEventListener("scroll", () => {

    if (window.scrollY >= hero.offsetHeight) {
        navbar.classList.add("scrolled");
    }
    else {
        navbar.classList.remove("scrolled");
    }

});


// Property & Agent Card Slider

let propertySections = document.querySelectorAll(
    ".ourProperty, .ourAgentcontainer"
);

propertySections.forEach((section) => {

    let propertyTrack = section.querySelector(".propertyTrack");
    let dotsContainer = section.querySelector(".propertyDots");

    let currentSlide = 0;
    let autoSlide;

    // Store all original cards

    let allCards = [];

    let originalSlides = propertyTrack.querySelectorAll(".propertySlide");

    originalSlides.forEach((slide) => {

        allCards.push(
            ...slide.querySelectorAll(".propertyCardContainer")
        );

    });


    // Setup Slider

    function setupSlider() {

        clearInterval(autoSlide);

        propertyTrack.innerHTML = "";

        let mobileView = window.innerWidth <= 767;

        let cardsPerSlide = mobileView ? 1 : 3;

        // Create new slides

        for (let i = 0; i < allCards.length; i += cardsPerSlide) {

            let newSlide = document.createElement("div");

            newSlide.classList.add("propertySlide");

            allCards.slice(i, i + cardsPerSlide).forEach((card) => {

                newSlide.appendChild(card);

            });

            propertyTrack.appendChild(newSlide);

        }


        // Create Dots

        dotsContainer.innerHTML = "";

        for (let i = 0; i < propertyTrack.children.length; i++) {

            let dot = document.createElement("span");

            dot.classList.add("dot");

            if (i === 0) {
                dot.classList.add("active");
            }

            dotsContainer.appendChild(dot);

        }


        currentSlide = 0;

        propertyTrack.style.transform = "translateX(0%)";


        // Dot Click Event

        let dots = dotsContainer.querySelectorAll(".dot");

        dots.forEach((dot, index) => {

            dot.addEventListener("click", () => {

                changeSlide(index);

            });

        });

        startAutoSlide();

    }


    // Change Slide

    function changeSlide(index) {

        let totalSlides = propertyTrack.children.length;

        currentSlide = index;

        let move = window.innerWidth <= 767
            ? 100 / totalSlides
            : 50;

        propertyTrack.style.transform =
            `translateX(-${currentSlide * move}%)`;


        // Active Dot

        let dots = dotsContainer.querySelectorAll(".dot");

        dots.forEach((dot, i) => {

            dot.classList.toggle("active", i === currentSlide);

        });


        clearInterval(autoSlide);

        startAutoSlide();

    }


    // Automatic Slider

    function startAutoSlide() {

        clearInterval(autoSlide);

        autoSlide = setInterval(() => {

            let totalSlides = propertyTrack.children.length;

            let nextSlide = (currentSlide + 1) % totalSlides;

            changeSlide(nextSlide);

        }, 3000);

    }


    // Initial Setup

    setupSlider();


    // Responsive Slider

    window.addEventListener("resize", setupSlider);

});


// Testimonial Slider

let clientContainer = document.querySelector(".clientTrack");

let clientSlides = document.querySelectorAll(".clientSlide");

let clientDots = document.querySelectorAll(".whatClientSaysDot .dots");

let currentClientSlide = 0;

let clientAutoSlide;


function changeClientSlide(index) {

    currentClientSlide = index;

    clientContainer.style.transform =
        `translateX(-${currentClientSlide * 50}%)`;


    clientDots.forEach((dot, i) => {

        dot.classList.toggle("actives", i === currentClientSlide);

    });


    clearInterval(clientAutoSlide);

    startClientAutoSlide();

}


// Testimonial Dot Click

clientDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        changeClientSlide(index);

    });

});


// Testimonial Auto Slider

function startClientAutoSlide() {

    clearInterval(clientAutoSlide);

    clientAutoSlide = setInterval(() => {

        let nextSlide =
            currentClientSlide === clientSlides.length - 1
                ? 0
                : currentClientSlide + 1;

        changeClientSlide(nextSlide);

    }, 3000);

}

startClientAutoSlide();


// Navbar Active Link

// Hamburger Menu

let menuBtn = document.querySelector(".menuBtn");
let navMenu = document.querySelector(".navLinks");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("showMenu");

    let menuIcon = menuBtn.querySelector("i");

    if(navMenu.classList.contains("showMenu")){
        menuIcon.classList.replace("fa-bars", "fa-xmark");
    }
    else{
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    }

});

// Close menu after clicking a link

navMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("showMenu");

        let menuIcon = menuBtn.querySelector("i");

        menuIcon.classList.replace("fa-xmark", "fa-bars");

    });

});