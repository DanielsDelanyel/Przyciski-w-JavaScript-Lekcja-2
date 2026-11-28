"use strict";

let avatar = document.getElementById("avatar");

let name = document.getElementById("name");

let description = document.getElementById("description");

let toggleBtn = document.getElementById("toggle-btn");

toggleBtn.addEventListener("click", function() {
/*

name.textContent = "Orzeu";

description.textContent = "Ty sie upieczesz w tym swetrze.";

avatar.src = "https://png.pngtree.com/thumb_back/fw800/background/20250228/pngtree-an-eagle-wearing-a-sweater-and-tie-pale-blue-background-image_17035771.jpg";

document.body.classList.remove("hero");
document.body.classList.add("villain");
*/

let isHero = document.body.classList.contains("hero");

if (isHero) {
    document.body.classList.replace("hero", "villain");

    name.textContent = "Orzeu";

    description.textContent = "Ty sie upieczesz w tym swetrze.";

    avatar.src = "https://png.pngtree.com/thumb_back/fw800/background/20250228/pngtree-an-eagle-wearing-a-sweater-and-tie-pale-blue-background-image_17035771.jpg";
} else {
    document.body.classList.replace("villain", "hero");

    name.textContent = "Pterodaktyl";

    description.textContent = "Czy słyszałeś kiedyś krzyk pterodaktyla?";

    avatar.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgz3VHFpK-Hkbt5XZ5Nc1wM7icSmRvXxe1QbOTmoE6vwpchXx0wi2n0A0&s=10";

}


});