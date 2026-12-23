function menuPage() {
    const content = document.querySelector("#content");

    const menu = document.createElement("div");
    menu.classList.add("menu");

    const heading = document.createElement("div");
    heading.classList.add("menu-heading");

    const eyebrow = document.createElement("span");
    eyebrow.textContent = "MADE WITH LOVE · SERVED WITH FLAVOUR";

    const title = document.createElement("h1");
    title.textContent = "A little taste of India.";

    const description = document.createElement("p");
    description.textContent = "Comfort food, bold flavours and a little something for everyone.";

    heading.append(eyebrow, title, description);
    menu.appendChild(heading);

    const categories = [
        {
            name: "The Little Starters",
            items: [
                ["Paneer Tikka", "Smoky grilled paneer with mint chutney.", "₹220"],
                ["Samosa Duo", "Crispy pastry stuffed with spiced potatoes.", "₹90"],
                ["Masala Fries", "Golden fries tossed in our house masala.", "₹130"]
            ]
        },
        {
            name: "Proper Comfort Food",
            items: [
                ["Paneer Butter Masala", "Soft paneer in a rich, creamy tomato gravy.", "₹280"],
                ["Dal Makhani", "Slow-cooked black lentils finished with butter.", "₹240"],
                ["Veg Biryani", "Fragrant basmati rice with aromatic spices.", "₹250"]
            ]
        },
        {
            name: "Something on the Side",
            items: [
                ["Butter Naan", "Freshly baked and generously buttered.", "₹50"],
                ["Garlic Naan", "Soft naan with garlic and fresh coriander.", "₹70"],
                ["Jeera Rice", "Basmati rice tempered with roasted cumin.", "₹150"]
            ]
        }
    ];

    categories.forEach(category => {
        const section = document.createElement("section");
        section.classList.add("menu-section");

        const categoryTitle = document.createElement("h2");
        categoryTitle.textContent = category.name;

        const items = document.createElement("div");
        items.classList.add("menu-items");

        category.items.forEach(item => {
            const card = document.createElement("div");
            card.classList.add("menu-card");

            const name = document.createElement("h3");
            name.textContent = item[0];

            const details = document.createElement("p");
            details.textContent = item[1];

            const price = document.createElement("span");
            price.textContent = item[2];

            card.append(name, details, price);
            items.appendChild(card);
        });

        section.append(categoryTitle, items);
        menu.appendChild(section);
    });

    content.appendChild(menu);
}

export default menuPage;