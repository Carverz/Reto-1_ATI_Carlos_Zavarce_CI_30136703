
function init() {


    const logo = document.querySelector("nav a");
    logo.innerHTML = config.site[0] + "<span>" + config.site[1] + "</span>" + config.site[2];
    logo.href = "index.html?lang=" + lang;

    const searchButton = document.querySelector("nav form button");
    searchButton.textContent = config.search;

    const searchInput = document.querySelector("nav form input");
    searchInput.placeholder = config.search + "...";

    const searchForm = document.querySelector("nav form");

    searchForm.addEventListener("submit", function(event) {
        event.preventDefault();
        window.location.href = "index.html?lang=" + lang + "&query=" + encodeURIComponent(searchInput.value);

    });

    const footer = document.querySelector("footer p");
    footer.textContent = config.copyRight;

    const params = new URLSearchParams(window.location.search);
    const ci = params.get("ci");


    if (!ci || !/^\d+$/.test(ci)) {
        document.querySelector(".profile_info h1").textContent = "Perfil no encontrado";
        return;
    }

    const script = document.createElement("script");
    script.src = ci + "/profile.json";


    script.addEventListener("load", function() {
        showProfile();
    });

    script.addEventListener("error", function() {
        document.querySelector(".profile_info h1").textContent = "Perfil no encontrado";
    });

    document.head.appendChild(script);
}

function showProfile() {


    document.title = profile.name;


    const heading = document.querySelector(".profile_info h1");
    heading.textContent = profile.name;


    const description = document.querySelector(".description");
    description.textContent = profile.description;


    const source = document.querySelector(".profile_image source");
    source.srcset = profile.ci + "/" + profile.ci + "Big" + profile.image_ext;


    const image = document.querySelector(".profile_image img");
    image.src = profile.ci + "/" + profile.ci + "Small" + profile.image_ext;
    image.alt = profile.name;

   
    const likes = document.querySelectorAll(".likes span");

    likes[0].textContent = config.color + ":";
    likes[1].textContent = profile.color;

    likes[2].textContent = selectLabel(config.book, profile.book) + ":";
    likes[3].textContent = profile.book.join(", ");

    likes[4].textContent = selectLabel(config.music, profile.music) + ":";
    likes[5].textContent = profile.music.join(", ");


    likes[6].textContent = selectLabel(config.video_game, profile.video_game) + ":";
    likes[7].textContent = profile.video_game.join(", ");


    likes[8].textContent = config.language + ":";
    likes[9].textContent = profile.language.join(", ");


    const emailText = document.querySelector(".profile_info p1");
    const emailLink = document.querySelector(".profile_info a");

    const emailParts = config.email.split("[email]");

    emailLink.textContent = profile.email;
    emailLink.href = "mailto:" + profile.email;

    emailText.textContent = emailParts[0];
    emailText.appendChild(emailLink);
    emailText.append(emailParts[1]);
}

function selectLabel(labels, values) {


    if (values.length === 1) {
        return labels[0];
    } else {
        return labels[1];
    }
}


loadConfig(init);
