
function init() {

    document.title = config.site.join("") + " " + config.semester.replace("Semestre ", "");


    const logo = document.querySelector("nav a");
    logo.innerHTML = config.site[0] + "<span>" + config.site[1] + "</span>" + config.site[2];

    const heading = document.querySelector("h1");
    heading.textContent = config.semester;


    const searchButton = document.querySelector("nav form button");
    searchButton.textContent = config.search;


    const searchInput = document.querySelector("nav form input");
    searchInput.setAttribute("placeholder", config.search + "...");


    const footer = document.querySelector("footer p");
    footer.textContent = config.copyRight;

}


init();
