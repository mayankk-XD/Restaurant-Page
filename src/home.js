import bilota from "../image/bilota.png";
export default function homePage() {
    const content = document.querySelector("#content");

    content.innerHTML = `
        <main class="hero">
            <div class="hero-text">
                <span class="eyebrow">A neighbourhood kitchen · Est. 2026</span>

                <h1>Good food. Bad decisions. Happy stomachs.</h1>

                <p>
                    A little chaos, a lot of flavour. Freshly cooked comfort food,
                    generous portions and good bites worth coming back for.
                    Welcome to The Hungry Bilota.
                </p>

                <button class="primary-btn">Explore our menu ↗</button>
            </div>

            <img
                class="hero-image"
                src="${bilota}"
                alt="The Hungry Bilota restaurant"
            />
        </main>
    `;
}
