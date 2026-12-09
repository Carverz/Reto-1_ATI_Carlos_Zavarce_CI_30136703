
const params = new URLSearchParams(window.location.search);

let lang = params.get("lang");

if (lang) {
    lang = lang.toLowerCase();
}

if (lang !== "es" && lang !== "en" && lang !== "pt") {
    lang = "es";
}

function loadConfig(callback) {

    document.documentElement.lang = lang;

    const script = document.createElement("script");

    script.src = "conf/config" + lang.toUpperCase() + ".json";

    script.addEventListener("load", callback);

    document.head.appendChild(script);
}
