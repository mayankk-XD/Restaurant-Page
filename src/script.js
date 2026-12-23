import "./styles.css";
import menuPage from "./menu.js";
import contactPage from "./contact.js";

const menuBtn = document.querySelector(".nav-links button:nth-child(2)");
const contactBtn = document.querySelector(".nav-links button:nth-child(3)");


menuBtn.addEventListener("click", () => {
    const content = document.querySelector("#content");
    content.innerHTML = "";
    menuPage();
});

contactBtn.addEventListener("click", () => {
    const content = document.querySelector("#content");
    content.innerHTML = "";
    contactPage();
});