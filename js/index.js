
function init() {

    document.title = config.site.join("") + " " + config.semester.split(" ").pop();

    const logo = document.querySelector("nav a");
    logo.innerHTML = config.site[0] + "<span>" + config.site[1] + "</span>" + config.site[2];
    logo.href = "index.html?lang=" + lang;

    const heading = document.querySelector("h1");
    heading.textContent = config.semester;

    const searchButton = document.querySelector("nav form button");
    searchButton.textContent = config.search;

    const searchInput = document.querySelector("nav form input");
    searchInput.placeholder = config.search + "...";

    const footer = document.querySelector("footer p");
    footer.textContent = config.copyRight;

    const searchForm = document.querySelector("nav form");

    const query = params.get("query") || "";

    searchInput.value = query;

    loadProfiles(query);

    searchInput.addEventListener("input", function() {
        loadProfiles(searchInput.value);
    });

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();
        loadProfiles(searchInput.value);
    });
}

function loadProfiles(query = "") {

    const container = document.querySelector(".student_container");

    container.innerHTML = "";

    const filteredProfiles = profiles.filter(function(student) {
        return student.name.toLowerCase().includes(query.toLowerCase().trim());
    });

    if (filteredProfiles.length === 0) {

        const message = document.createElement("p");
        message.textContent = config.noResults.replace("[query]", query);
        message.className = "no_results";

        container.appendChild(message);

        return;
    }

    for (const student of filteredProfiles) {

        const card = document.createElement("a");
        card.className = "student_profile";
        card.href = "profile.html?ci=" + student.ci + "&lang=" + lang;

        const picture = document.createElement("picture");

        const source = document.createElement("source");
        source.media = "(min-width: 769px)";
        source.srcset = student.ci + "/" + student.ci + "Big" + student.image_ext;

        const image = document.createElement("img");
        image.src = student.ci + "/" + student.ci + "Small" + student.image_ext;
        image.alt = student.name;

        const name = document.createElement("p");
        name.textContent = student.name;

        picture.appendChild(source);
        picture.appendChild(image);

        card.appendChild(picture);
        card.appendChild(name);

        card.addEventListener("click", function(event) {
            event.preventDefault();
            window.location.href = card.href;
        });

        container.appendChild(card);
    }
}

loadConfig(init);
