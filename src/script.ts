const sideBar = document.getElementById("sideBar") as HTMLElement;
const menuButton = document.getElementById("menuButton") as HTMLElement;

menuButton.addEventListener("click", () => {
    sideBar.classList.toggle("collapsed");
});