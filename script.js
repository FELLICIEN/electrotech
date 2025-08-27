// Données des produits
const products = [
    { id: 1, name: "Smartphone Ultra X", price: 599.99, category: "smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 2, name: "Laptop Pro 15\"", price: 1299.99, category: "ordinateurs", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 3, name: "Écouteurs Sans Fil", price: 149.99, category: "accessoires", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 4, name: "Montre Connectée FitPro", price: 199.99, category: "montres", image: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 5, name: "Tablette Galaxy Tab S7", price: 699.99, category: "tablettes", image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 6, name: "Enceinte Bluetooth", price: 89.99, category: "accessoires", image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 7, name: "Souris Gaming", price: 79.99, category: "accessoires", image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" },
    { id: 8, name: "Clavier Mécanique", price: 119.99, category: "accessoires", image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" }
];

// Initialiser le panier depuis le localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
const cartCount = document.querySelector('.cart-count');

// Mettre à jour le compteur du panier
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
}

// Ajouter des produits au panier
function setupAddToCartButtons() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-id'));
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));

            // Vérifier si le produit est déjà dans le panier
            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    quantity: 1
                });
            }

            // Sauvegarder dans le localStorage
            localStorage.setItem('cart', JSON.stringify(cart));

            // Mettre à jour le compteur du panier
            updateCartCount();

            // Afficher une notification
            alert(`"${name}" a été ajouté au panier!`);
        });
    });
}

// Fonction pour générer les produits
function generateProducts() {
    const productsGrid = document.querySelector('.products-grid');
    if (!productsGrid) return;

    let productsHTML = '';

    products.forEach(product => {
        productsHTML += `
            <div class="product-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.name}" class="product-img">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">${product.price.toFixed(2)} €</p>
                    <div class="product-actions">
                        <button class="btn">Détails</button>
                        <button class="btn add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">Ajouter</button>
                    </div>
                </div>
            </div>
        `;
    });

    productsGrid.innerHTML = productsHTML;
    setupAddToCartButtons();
}

// Filtrer les produits
function setupProductFilters() {
    document.querySelectorAll('.filter-options button').forEach(button => {
        button.addEventListener('click', function () {
            // Retirer la classe active de tous les boutons
            document.querySelectorAll('.filter-options button').forEach(btn => {
                btn.classList.remove('active');
            });

            // Ajouter la classe active au bouton cliqué
            this.classList.add('active');

            const filter = this.textContent.toLowerCase();

            // Filtrer les produits
            const productCards = document.querySelectorAll('.product-card');

            productCards.forEach(card => {
                if (filter === 'tous') {
                    card.style.display = 'block';
                } else {
                    const category = card.getAttribute('data-category');
                    if (category.includes(filter)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}

// Mettre à jour l'affichage du panier
function updateCartDisplay() {
    const cartItemsList = document.getElementById('cart-items-list');
    const subtotalElement = document.getElementById('subtotal');
    const totalElement = document.getElementById('total');

    if (!cartItemsList) return;

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<p class="empty-cart-message">Votre panier est vide.</p>';
        if (subtotalElement) subtotalElement.textContent = '0,00 FCFA';
        if (totalElement) totalElement.textContent = '0,00 FCFA';
        return;
    }

    let cartHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        cartHTML += `
            <div class="cart-item">
                <img src="${products.find(p => p.id === item.id).image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-price">${item.price.toFixed(2)} FCFA</p>
                    <div class="cart-item-actions">
                        <div class="quantity">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Supprimer</button>
                    </div>
                </div>
            </div>
        `;
    });

    cartItemsList.innerHTML = cartHTML;
    if (subtotalElement) subtotalElement.textContent = `${subtotal.toFixed(2)} FCFA`;
    if (totalElement) totalElement.textContent = `${subtotal.toFixed(2)} FCFA`;

    // Ajouter les événements pour les boutons de quantité et de suppression
    document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === id);
            if (item) {
                item.quantity += 1;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            }
        });
    });

    document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-id'));
            const item = cart.find(item => item.id === id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            }
        });
    });

    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-id'));
            cart = cart.filter(item => item.id !== id);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            updateCartCount();
        });
    });

    document.querySelectorAll('.quantity-input').forEach(input => {
        input.addEventListener('change', function () {
            const id = parseInt(this.getAttribute('data-id'));
            const quantity = parseInt(this.value);
            const item = cart.find(item => item.id === id);
            if (item && quantity > 0) {
                item.quantity = quantity;
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartDisplay();
                updateCartCount();
            }
        });
    });
}

// Formulaire de contact
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        alert('Votre message a été envoyé! Nous vous répondrons dans les plus brefs délais.');
        contactForm.reset();
    });
}

// Initialiser la page
document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    generateProducts();
    setupProductFilters();
    updateCartDisplay();
    setupContactForm();
    setupAddToCartButtons();
});