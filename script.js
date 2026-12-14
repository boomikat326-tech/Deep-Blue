// DEEPBLUE - Ocean Exploration

document.addEventListener("DOMContentLoaded", () => {

    // Smooth navigation
    const links = document.querySelectorAll('nav a');

    links.forEach(link => {
        link.addEventListener("click", function(event) {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

    // Explore button interaction
    const exploreButton = document.querySelector(".explore-btn");

    exploreButton.addEventListener("click", () => {
        document.querySelector("#explore").scrollIntoView({
            behavior: "smooth"
        });
    });

    // Reveal sections when scrolling
    const sections = document.querySelectorAll(
        ".explore-section, .about-section"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.2
    });

    sections.forEach(section => {
        observer.observe(section);
    });

});
