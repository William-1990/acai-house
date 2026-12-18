
// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// FILTROS DO CARDÁPIO
const filters = document.querySelectorAll(".filter");
const products = document.querySelectorAll(".product-card");

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        filters.forEach(button => button.classList.remove("active"));
        filter.classList.add("active");

        const category = filter.dataset.filter;

        products.forEach(product => {
            if (
                category === "todos" ||
                product.dataset.category === category
            ) {
                product.classList.remove("hidden");
            } else {
                product.classList.add("hidden");
            }
        });
    });
});

// PEDIDOS PELO WHATSAPP
const whatsappNumber = "5551993096849";

document.querySelectorAll(".order-button").forEach(button => {
    button.addEventListener("click", () => {
        const productName = button.dataset.product;

        const message = `Olá! Gostaria de saber mais sobre o produto: ${productName}.`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    });
});

// ANO AUTOMÁTICO
document.getElementById("year").textContent = new Date().getFullYear();
