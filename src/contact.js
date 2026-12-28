
export default function contactPage() {
    const content = document.querySelector("#content");
    content.innerHTML = "";

    const contact = document.createElement("div");
    contact.classList.add("contact");

    const heading = document.createElement("h1");
    heading.textContent = "Get in Touch";

    const description = document.createElement("p");
    description.textContent = "We'd love to hear from you. Visit us or get in touch.";

    const address = document.createElement("p");
    address.textContent = "The Hungry Bilota, Billapur, Billu Pradesh";

    const phone = document.createElement("p");
    phone.textContent = "Phone: +91 90X2X217X2";

    const email = document.createElement("p");
    email.textContent = "Email: hello@thehungrybilota.com";

    contact.append(heading, description, address, phone, email);
    content.appendChild(contact);
}
