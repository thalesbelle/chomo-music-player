"use strict";
const sideBar = document.getElementById("sideBar");
const menuButton = document.getElementById("menuButton");
menuButton.addEventListener("click", () => {
    sideBar.classList.toggle("collapsed");
});
