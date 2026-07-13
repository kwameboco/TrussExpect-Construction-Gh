const images = document.querySelectorAll(".project-card img");
let currentIndex = 0;

images.forEach((image, index) => {
    image.addEventListener("click", function () {
        currentIndex = index;
        showPopup();
    });
});

function showPopup() {
    const oldPopup = document.querySelector(".image-popup");
    if (oldPopup) oldPopup.remove();

    const popup = document.createElement("div");
    popup.classList.add("image-popup");

    popup.innerHTML = `
        <span class="close-popup">&times;</span>
        <span class="prev-popup">&#10094;</span>
        <img src="${images[currentIndex].src}" alt="">
        <span class="next-popup">&#10095;</span>
    `;

    document.body.appendChild(popup);

    popup.querySelector(".close-popup").onclick = () => popup.remove();

    popup.querySelector(".prev-popup").onclick = (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showPopup();
    };

    popup.querySelector(".next-popup").onclick = (e) => {
        e.stopPropagation();
        currentIndex = (currentIndex + 1) % images.length;
        showPopup();
    };

    popup.onclick = (e) => {
        if (e.target === popup) popup.remove();
    };
}
document.onkeydown = (e) => {
    if (e.key === "ArrowLeft") {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showPopup();
    }

    if (e.key === "ArrowRight") {
        currentIndex = (currentIndex + 1) % images.length;
        showPopup();
    }

    if (e.key === "Escape") {
        const popup = document.querySelector(".image-popup");
        if (popup) {
            popup.remove();
            document.onkeydown = null;
        }
    }
};
// Statistics Counter

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const updateCounter = () => {
        const increment = Math.ceil(target / 100);

        if (count < target) {
            count += increment;

            if (count > target) {
                count = target;
            }

            counter.textContent = count;
            setTimeout(updateCounter, 20);
        } else {
            counter.textContent = target;
        }
    };

    updateCounter();
});
// Back to Top Button

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});