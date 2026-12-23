function contactPage() {
    const content = document.querySelector("#content");

    const contact = document.createElement("div");
    contact.classList.add("contact");

    const heading = document.createElement("h1");
    heading.textContent = "Get in Touch";

    const description = document.createElement("p");
    description.textContent = "We'd love to hear from you. Visit us or get in touch.";

    const address = document.createElement("p");
    address.textContent = "123 Food Street, Raipur, Chhattisgarh";

    const phone = document.createElement("p");
    phone.textContent = "Phone: +91 98765 43210";

    const email = document.createElement("p");
    email.textContent = "Email: hello@thehungrybilota.com";

    contact.append(heading, description, address, phone, email);
    content.appendChild(contact);
}

export default contactPage;