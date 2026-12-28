
import "./styles.css";
import homePage from "./home.js";
import menuPage from "./menu.js";
import contactPage from "./contact.js";

const homeBtn = document.querySelector(".nav-links button:nth-child(1)");
const menuBtn = document.querySelector(".nav-links button:nth-child(2)");
const contactBtn = document.querySelector(".nav-links button:nth-child(3)");

homePage();

homeBtn.addEventListener("click", () => {
    homePage();
});

menuBtn.addEventListener("click", () => {
    menuPage();
});

contactBtn.addEventListener("click", () => {
    contactPage();
});
const exploreBtn = document.querySelector(".primary-btn");

exploreBtn.addEventListener("click", () => {
    menuPage();
});