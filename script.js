document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation
    const links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigation clicked");
        });
    });

    // Welcome message
    console.log("Gattu Uday Portfolio loaded successfully!");
});