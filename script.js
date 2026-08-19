/* =========================================================
   KISANFRESH
   Fresh From Farm to Your Home
   Main JavaScript
   ========================================================= */


/* =========================================================
   1. PRODUCT DATA
   ========================================================= */

const products = [
    {
        id: 1,
        name: "Fresh Tomato",
        marathi: "ताजे टोमॅटो",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 40,
        unit: "kg",
        rating: 4.8,
        reviews: 124,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 2,
        name: "Potato",
        marathi: "बटाटा",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 35,
        unit: "kg",
        rating: 4.7,
        reviews: 98,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 3,
        name: "Fresh Onion",
        marathi: "कांदा",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 45,
        unit: "kg",
        rating: 4.9,
        reviews: 156,
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 4,
        name: "Green Chilli",
        marathi: "हिरवी मिरची",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 80,
        unit: "kg",
        rating: 4.6,
        reviews: 71,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 5,
        name: "Carrot",
        marathi: "गाजर",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 60,
        unit: "kg",
        rating: 4.8,
        reviews: 83,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 6,
        name: "Cabbage",
        marathi: "कोबी",
        category: "Vegetables",
        categoryMr: "भाज्या",
        price: 30,
        unit: "kg",
        rating: 4.5,
        reviews: 62,
        badge: "Value",
        image: "https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?auto=format&fit=crop&w=700&q=80"
    },

 {
    id: 7,
    name: "Cauliflower",
    marathi: "फ्लॉवर",
    category: "Vegetables",
    categoryMr: "भाज्या",
    price: 55,
    unit: "kg",
    rating: 4.7,
    reviews: 76,
    badge: "Fresh",
    image: "https://images.unsplash.com/photo-1568584711271-1d8d8c7a6a9f?auto=format&fit=crop&w=700&q=80"
},

    {
        id: 8,
        name: "Spinach",
        marathi: "पालक",
        category: "Leafy Greens",
        categoryMr: "पालेभाज्या",
        price: 25,
        unit: "bunch",
        rating: 4.9,
        reviews: 142,
        badge: "Organic",
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=700&q=80"
    },

   {
    id: 9,
    name: "Coriander",
    marathi: "कोथिंबीर",
    category: "Leafy Greens",
    categoryMr: "पालेभाज्या",
    price: 20,
    unit: "bunch",
    rating: 4.9,
    reviews: 187,
    badge: "Fresh",
    image: "https://images.unsplash.com/photo-1588879460618-9246c4f3a5e1?auto=format&fit=crop&w=700&q=80"
},

    {
        id: 10,
        name: "Fenugreek",
        marathi: "मेथी",
        category: "Leafy Greens",
        categoryMr: "पालेभाज्या",
        price: 25,
        unit: "bunch",
        rating: 4.7,
        reviews: 91,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1628773822503-930a7eaecf80?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 11,
        name: "Banana",
        marathi: "केळी",
        category: "Fruits",
        categoryMr: "फळे",
        price: 50,
        unit: "dozen",
        rating: 4.8,
        reviews: 119,
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 12,
        name: "Apple",
        marathi: "सफरचंद",
        category: "Fruits",
        categoryMr: "फळे",
        price: 160,
        unit: "kg",
        rating: 4.9,
        reviews: 201,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 13,
        name: "Orange",
        marathi: "संत्रे",
        category: "Fruits",
        categoryMr: "फळे",
        price: 90,
        unit: "kg",
        rating: 4.7,
        reviews: 107,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 14,
        name: "Mango",
        marathi: "आंबा",
        category: "Fruits",
        categoryMr: "फळे",
        price: 120,
        unit: "kg",
        rating: 4.9,
        reviews: 230,
        badge: "Seasonal",
        image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 15,
        name: "Fresh Milk",
        marathi: "ताजे दूध",
        category: "Dairy",
        categoryMr: "दुग्धजन्य",
        price: 60,
        unit: "litre",
        rating: 4.8,
        reviews: 145,
        badge: "Farm Fresh",
        image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=80"
    },

    {
        id: 16,
        name: "Curd",
        marathi: "दही",
        category: "Dairy",
        categoryMr: "दुग्धजन्य",
        price: 70,
        unit: "500g",
        rating: 4.7,
        reviews: 84,
        badge: "Fresh",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80"
    }
];


/* =========================================================
   2. CATEGORY DATA
   ========================================================= */

const categories = [
    {
        name: "Vegetables",
        marathi: "भाज्या",
        count: "12+ Products",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Leafy Greens",
        marathi: "पालेभाज्या",
        count: "8+ Products",
        image: "https://images.unsplash.com/photo-1536486571140-9b8c5f4c0a4d?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Fruits",
        marathi: "फळे",
        count: "15+ Products",
        image: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=800&q=80"
    },

    {
        name: "Dairy",
        marathi: "दुग्धजन्य",
        count: "10+ Products",
        image: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=800&q=80"
    }
];


/* =========================================================
   3. APPLICATION STATE
   ========================================================= */

let cart = JSON.parse(localStorage.getItem("kisanFreshCart")) || [];

let wishlist =
    JSON.parse(localStorage.getItem("kisanFreshWishlist")) || [];

let orders =
    JSON.parse(localStorage.getItem("kisanFreshOrders")) || [];

let currentLanguage =
    localStorage.getItem("kisanFreshLanguage") || "en";

let currentFilter = "All";

let currentSearch = "";

let currentSort = "default";


/* =========================================================
   4. DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initializeApplication();

});


/* =========================================================
   5. INITIALIZE APPLICATION
   ========================================================= */

function initializeApplication() {

    setupLogin();

    setupNavigation();

    setupLanguage();

    setupCategories();

    setupProducts();

    setupSearch();

    setupFilters();

    setupCart();

    setupWishlist();

    setupCheckout();

    setupProfile();

    setupOrders();

    setupNewsletter();

    setupScrollTop();

    setupModalClosing();

    updateCartUI();

    updateWishlistUI();

    applyLanguage();

    checkLoginState();

}


/* =========================================================
   6. LOGIN SYSTEM
   ========================================================= */

function setupLogin() {

    const loginForm = document.getElementById("loginForm");

    if (!loginForm) {
        return;
    }

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput =
            document.getElementById("loginEmail");

        const passwordInput =
            document.getElementById("loginPassword");

        if (!emailInput || !passwordInput) {
            return;
        }

        const email = emailInput.value.trim();

        const password = passwordInput.value.trim();

        if (!email || !password) {

            showToast(
                "Please enter email and password.",
                "error"
            );

            return;
        }

        const user = {

            name: email
                .split("@")[0]
                .replace(/[._-]/g, " ")
                .replace(/\b\w/g, letter => letter.toUpperCase()),

            email: email

        };

        localStorage.setItem(
            "kisanFreshUser",
            JSON.stringify(user)
        );

        const remember =
            document.getElementById("rememberMe");

        if (remember && remember.checked) {

            localStorage.setItem(
                "kisanFreshRemember",
                "true"
            );

        }

        showToast(
            "Login successful! Welcome to KisanFresh.",
            "success"
        );

        setTimeout(() => {

            showWebsite();

        }, 600);

    });


    const passwordToggle =
        document.getElementById("loginPasswordToggle");

    if (passwordToggle) {

        passwordToggle.addEventListener("click", () => {

            const password =
                document.getElementById("loginPassword");

            if (!password) {
                return;
            }

            if (password.type === "password") {

                password.type = "text";

                passwordToggle.innerHTML =
                    '<i class="fa-solid fa-eye-slash"></i>';

            } else {

                password.type = "password";

                passwordToggle.innerHTML =
                    '<i class="fa-solid fa-eye"></i>';

            }

        });

    }

}


/* =========================================================
   7. LOGIN STATE
   ========================================================= */

function checkLoginState() {

    const user =
        JSON.parse(
            localStorage.getItem("kisanFreshUser")
        );

    if (user) {

        showWebsite(false);

    } else {

        showLogin(false);

    }

}


function showWebsite(withAnimation = true) {

    const loginScreen =
        document.getElementById("loginScreen");

    const website =
        document.getElementById("websiteWrapper");

    if (loginScreen) {

        loginScreen.style.display = "none";

    }

    if (website) {

        website.style.display = "block";

    }

    if (withAnimation) {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


function showLogin(withAnimation = true) {

    const loginScreen =
        document.getElementById("loginScreen");

    const website =
        document.getElementById("websiteWrapper");

    if (website) {

        website.style.display = "none";

    }

    if (loginScreen) {

        loginScreen.style.display = "flex";

    }

    if (withAnimation) {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =========================================================
   8. LOGOUT
   ========================================================= */

function logoutUser() {

    localStorage.removeItem("kisanFreshUser");

    closeAllOverlays();

    showToast(
        "You have been logged out successfully.",
        "success"
    );

    setTimeout(() => {

        showLogin();

    }, 600);

}


/* =========================================================
   9. NAVIGATION
   ========================================================= */

function setupNavigation() {

    const mobileMenuButton =
        document.getElementById("mobileMenuBtn");

    const mobileNav =
        document.getElementById("mobileNav");

    const mobileOverlay =
        document.getElementById("mobileNavOverlay");

    const mobileClose =
        document.getElementById("mobileNavClose");

    if (mobileMenuButton) {

        mobileMenuButton.addEventListener(
            "click",
            () => {

                mobileNav?.classList.add("show");

                mobileOverlay?.classList.add("show");

            }
        );

    }

    if (mobileClose) {

        mobileClose.addEventListener(
            "click",
            closeMobileNavigation
        );

    }

    if (mobileOverlay) {

        mobileOverlay.addEventListener(
            "click",
            closeMobileNavigation
        );

    }


    document.querySelectorAll(
        ".mobile-nav-links a"
    ).forEach(link => {

        link.addEventListener("click", () => {

            closeMobileNavigation();

        });

    });


    document.querySelectorAll(
        'a[href^="#"]'
    ).forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId =
                this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    window.addEventListener("scroll", updateActiveNav);

}


function closeMobileNavigation() {

    document
        .getElementById("mobileNav")
        ?.classList.remove("show");

    document
        .getElementById("mobileNavOverlay")
        ?.classList.remove("show");

}


function updateActiveNav() {

    const sections = [
        "home",
        "categories",
        "shop",
        "about"
    ];

    const scrollPosition =
        window.scrollY + 160;

    let currentSection = "home";

    sections.forEach(id => {

        const section =
            document.getElementById(id);

        if (!section) {
            return;
        }

        if (
            scrollPosition >=
            section.offsetTop
        ) {

            currentSection = id;

        }

    });


    document.querySelectorAll(
        ".nav-link"
    ).forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (
            href === `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


/* =========================================================
   10. LANGUAGE
   ========================================================= */

function setupLanguage() {

    const languageButton =
        document.getElementById("languageBtn");

    const languageMenu =
        document.getElementById("languageMenu");

    if (languageButton) {

        languageButton.addEventListener(
            "click",
            event => {

                event.stopPropagation();

                languageMenu?.classList.toggle("show");

            }
        );

    }


    document.querySelectorAll(
        ".language-option"
    ).forEach(option => {

        option.addEventListener(
            "click",
            () => {

                const language =
                    option.dataset.language;

                if (!language) {
                    return;
                }

                currentLanguage = language;

                localStorage.setItem(
                    "kisanFreshLanguage",
                    language
                );

                applyLanguage();

                languageMenu?.classList.remove(
                    "show"
                );

            }
        );

    });


    document.addEventListener("click", event => {

        if (
            !event.target.closest(
                ".language-switcher"
            )
        ) {

            languageMenu?.classList.remove(
                "show"
            );

        }

    });

}


function applyLanguage() {

    const language =
        currentLanguage;

    document
        .querySelectorAll("[data-en][data-mr]")
        .forEach(element => {

            const value =
                language === "mr"
                    ? element.dataset.mr
                    : element.dataset.en;

            if (
                value !== undefined &&
                value !== null
            ) {

                element.textContent = value;

            }

        });


    document
        .querySelectorAll(".language-option")
        .forEach(option => {

            option.classList.toggle(
                "active",
                option.dataset.language === language
            );

        });


    const languageText =
        document.getElementById("currentLanguage");

    if (languageText) {

        languageText.textContent =
            language === "mr"
                ? "मराठी"
                : "English";

    }


    renderProducts();

    renderCategories();

}


/* =========================================================
   11. CATEGORIES
   ========================================================= */

function setupCategories() {

    renderCategories();

}


function renderCategories() {

    const container =
        document.getElementById("categoryGrid");

    if (!container) {
        return;
    }

    container.innerHTML =
        categories.map(category => `

            <button
                class="category-card"
                data-category="${category.name}"
            >

                <div class="category-image">

                    <img
                        src="${category.image}"
                        alt="${category.name}"
                        loading="lazy"
                    >

                </div>

                <div class="category-content">

                    <h3>
                        ${
                            currentLanguage === "mr"
                                ? category.marathi
                                : category.name
                        }
                    </h3>

                    <span>
                        ${category.count}
                    </span>

                </div>

            </button>

        `).join("");


    container
        .querySelectorAll(".category-card")
        .forEach(card => {

            card.addEventListener(
                "click",
                () => {

                    currentFilter =
                        card.dataset.category;

                    updateFilterButtons();

                    document
                        .getElementById("shop")
                        ?.scrollIntoView({
                            behavior: "smooth"
                        });

                    renderProducts();

                }
            );

        });

}


/* =========================================================
   12. PRODUCTS
   ========================================================= */

function setupProducts() {

    renderProducts();

}


function renderProducts() {

    const container =
        document.getElementById("productsGrid");

    const noProducts =
        document.getElementById("noProducts");

    if (!container) {
        return;
    }


    let filteredProducts =
        products.filter(product => {

            const matchesFilter =
                currentFilter === "All" ||
                product.category === currentFilter;

            const searchText =
                currentSearch.toLowerCase();

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(searchText) ||

                product.marathi
                    .toLowerCase()
                    .includes(searchText);

            return (
                matchesFilter &&
                matchesSearch
            );

        });


    if (currentSort === "price-low") {

        filteredProducts.sort(
            (a, b) => a.price - b.price
        );

    }

    if (currentSort === "price-high") {

        filteredProducts.sort(
            (a, b) => b.price - a.price
        );

    }

    if (currentSort === "rating") {

        filteredProducts.sort(
            (a, b) => b.rating - a.rating
        );

    }


    if (filteredProducts.length === 0) {

        container.innerHTML = "";

        noProducts?.classList.add("show");

        return;

    }


    noProducts?.classList.remove("show");


    container.innerHTML =
        filteredProducts.map(
            createProductCard
        ).join("");


    attachProductEvents();

}


function createProductCard(product) {

    const isWishlisted =
        wishlist.includes(product.id);

    const displayName =
        currentLanguage === "mr"
            ? product.marathi
            : product.name;

    return `

        <article
            class="product-card"
            data-product-id="${product.id}"
        >

            <div class="product-image-wrap">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <span class="product-badge">
                    ${product.badge}
                </span>

                <button
                    class="product-wishlist ${
                        isWishlisted ? "active" : ""
                    }"
                    data-wishlist="${product.id}"
                    aria-label="Add to wishlist"
                >

                    <i class="${
                        isWishlisted
                            ? "fa-solid"
                            : "fa-regular"
                    } fa-heart"></i>

                </button>

            </div>


            <div class="product-content">

                <span class="product-category">
                    ${
                        currentLanguage === "mr"
                            ? product.categoryMr
                            : product.category
                    }
                </span>


                <h3 class="product-name">
                    ${displayName}
                </h3>


                ${
                    currentLanguage === "mr"
                        ? `
                            <div class="product-marathi">
                                ${product.name}
                            </div>
                        `
                        : ""
                }


                <div class="product-rating">

                    <i class="fa-solid fa-star"></i>

                    <strong>
                        ${product.rating}
                    </strong>

                    <span>
                        (${product.reviews})
                    </span>

                </div>


                <div class="product-price-row">

                    <div class="product-price">

                        <strong>
                            ₹${product.price}
                        </strong>

                        <span>
                            / ${product.unit}
                        </span>

                    </div>


                    <button
                        class="add-cart-btn"
                        data-add-cart="${product.id}"
                        aria-label="Add to cart"
                    >

                        <i class="fa-solid fa-plus"></i>

                    </button>

                </div>

            </div>

        </article>

    `;

}


function attachProductEvents() {

    document.querySelectorAll(
        "[data-add-cart]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(
                        button.dataset.addCart
                    );

                addToCart(id);

            }
        );

    });


    document.querySelectorAll(
        "[data-wishlist]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    Number(
                        button.dataset.wishlist
                    );

                toggleWishlist(id);

            }
        );

    });

}


/* =========================================================
   13. SEARCH
   ========================================================= */

function setupSearch() {

    const searchInput =
        document.getElementById("productSearch");

    if (!searchInput) {
        return;
    }

    searchInput.addEventListener(
        "input",
        event => {

            currentSearch =
                event.target.value.trim();

            renderProducts();

        }
    );

}


/* =========================================================
   14. FILTERS
   ========================================================= */

function setupFilters() {

    document.querySelectorAll(
        ".filter-btn"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                currentFilter =
                    button.dataset.filter || "All";

                updateFilterButtons();

                renderProducts();

            }
        );

    });


    const sortSelect =
        document.getElementById("sortProducts");

    if (sortSelect) {

        sortSelect.addEventListener(
            "change",
            event => {

                currentSort =
                    event.target.value;

                renderProducts();

            }
        );

    }

}


function updateFilterButtons() {

    document.querySelectorAll(
        ".filter-btn"
    ).forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.filter === currentFilter
        );

    });

}


/* =========================================================
   15. CART
   ========================================================= */

function setupCart() {

    const cartButton =
        document.getElementById("cartBtn");

    const cartClose =
        document.getElementById("cartClose");

    const overlay =
        document.getElementById("drawerOverlay");

    const checkoutButton =
        document.getElementById("checkoutBtn");


    cartButton?.addEventListener(
        "click",
        openCart
    );

    cartClose?.addEventListener(
        "click",
        closeCart
    );

    overlay?.addEventListener(
        "click",
        closeAllDrawers
    );

    checkoutButton?.addEventListener(
        "click",
        openCheckout
    );

}


function addToCart(productId) {

    const product =
        products.find(
            item => item.id === productId
        );

    if (!product) {
        return;
    }


    const existingItem =
        cart.find(
            item => item.id === productId
        );


    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            id: productId,
            quantity: 1
        });

    }


    saveCart();

    updateCartUI();

    showToast(
        `${product.name} added to cart.`,
        "success"
    );

}


function removeFromCart(productId) {

    cart =
        cart.filter(
            item => item.id !== productId
        );

    saveCart();

    updateCartUI();

}


function changeCartQuantity(
    productId,
    amount
) {

    const item =
        cart.find(
            item => item.id === productId
        );

    if (!item) {
        return;
    }

    item.quantity += amount;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    saveCart();

    updateCartUI();

}


function saveCart() {

    localStorage.setItem(
        "kisanFreshCart",
        JSON.stringify(cart)
    );

}


function getCartDetails() {

    return cart.map(item => {

        const product =
            products.find(
                product => product.id === item.id
            );

        return {
            ...product,
            quantity: item.quantity,
            subtotal:
                product.price * item.quantity
        };

    });

}


function calculateCartTotal() {

    return getCartDetails().reduce(
        (total, item) =>
            total + item.subtotal,
        0
    );

}


function updateCartUI() {

    const cartItemsContainer =
        document.getElementById("cartItems");

    const cartCount =
        document.getElementById("cartCount");

    const cartSubtotal =
        document.getElementById("cartSubtotal");

    const cartTotal =
        document.getElementById("cartTotal");

    const cartEmpty =
        document.getElementById("cartEmpty");

    const cartContent =
        document.getElementById("cartContent");


    const details =
        getCartDetails();


    const totalQuantity =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

        cartCount.style.display =
            totalQuantity > 0
                ? "grid"
                : "none";

    }


    if (details.length === 0) {

        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = "";
        }

        cartEmpty?.classList.remove("hidden");

        if (cartContent) {
            cartContent.style.display = "none";
        }

        if (cartEmpty) {
            cartEmpty.style.display = "block";
        }

        return;

    }


    cartEmpty?.classList.add("hidden");

    if (cartEmpty) {
        cartEmpty.style.display = "none";
    }

    if (cartContent) {
        cartContent.style.display = "flex";
    }


    if (cartItemsContainer) {

        cartItemsContainer.innerHTML =
            details.map(
                createCartItem
            ).join("");


        attachCartEvents();

    }


    const subtotal =
        calculateCartTotal();

    const delivery =
        subtotal >= 499 ? 0 : 40;

    const total =
        subtotal + delivery;


    if (cartSubtotal) {

        cartSubtotal.textContent =
            `₹${subtotal}`;

    }

    const deliveryElement =
        document.getElementById("cartDelivery");

    if (deliveryElement) {

        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : `₹${delivery}`;

    }

    if (cartTotal) {

        cartTotal.textContent =
            `₹${total}`;

    }

}


function createCartItem(item) {

    const name =
        currentLanguage === "mr"
            ? item.marathi
            : item.name;

    return `

        <div
            class="cart-item"
            data-cart-item="${item.id}"
        >

            <div class="cart-item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                >

            </div>


            <div class="cart-item-info">

                <h4>${name}</h4>

                <span>
                    ₹${item.price} / ${item.unit}
                </span>

                <div class="quantity-controls">

                    <button
                        data-cart-minus="${item.id}"
                    >
                        <i class="fa-solid fa-minus"></i>
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        data-cart-plus="${item.id}"
                    >
                        <i class="fa-solid fa-plus"></i>
                    </button>

                </div>

            </div>


            <div>

                <div class="cart-item-price">
                    ₹${item.subtotal}
                </div>

                <button
                    class="remove-cart-item"
                    data-remove-cart="${item.id}"
                    aria-label="Remove"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>

    `;

}


function attachCartEvents() {

    document.querySelectorAll(
        "[data-cart-minus]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                changeCartQuantity(
                    Number(button.dataset.cartMinus),
                    -1
                );

            }
        );

    });


    document.querySelectorAll(
        "[data-cart-plus]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                changeCartQuantity(
                    Number(button.dataset.cartPlus),
                    1
                );

            }
        );

    });


    document.querySelectorAll(
        "[data-remove-cart]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                removeFromCart(
                    Number(button.dataset.removeCart)
                );

                showToast(
                    "Item removed from cart.",
                    "info"
                );

            }
        );

    });

}


function openCart() {

    document
        .getElementById("cartDrawer")
        ?.classList.add("show");

    document
        .getElementById("drawerOverlay")
        ?.classList.add("show");

    document.body.classList.add(
        "drawer-open"
    );

}


function closeCart() {

    document
        .getElementById("cartDrawer")
        ?.classList.remove("show");

    document
        .getElementById("drawerOverlay")
        ?.classList.remove("show");

    document.body.classList.remove(
        "drawer-open"
    );

}


function closeAllDrawers() {

    document
        .getElementById("cartDrawer")
        ?.classList.remove("show");

    document
        .getElementById("wishlistDrawer")
        ?.classList.remove("show");

    document
        .getElementById("drawerOverlay")
        ?.classList.remove("show");

    document.body.classList.remove(
        "drawer-open"
    );

}


/* =========================================================
   16. WISHLIST
   ========================================================= */

function setupWishlist() {

    const wishlistButton =
        document.getElementById("wishlistBtn");

    const wishlistClose =
        document.getElementById("wishlistClose");


    wishlistButton?.addEventListener(
        "click",
        openWishlist
    );

    wishlistClose?.addEventListener(
        "click",
        closeWishlist
    );

}


function toggleWishlist(productId) {

    const product =
        products.find(
            item => item.id === productId
        );

    if (!product) {
        return;
    }


    if (wishlist.includes(productId)) {

        wishlist =
            wishlist.filter(
                id => id !== productId
            );

        showToast(
            `${product.name} removed from wishlist.`,
            "info"
        );

    } else {

        wishlist.push(productId);

        showToast(
            `${product.name} added to wishlist.`,
            "success"
        );

    }


    saveWishlist();

    updateWishlistUI();

    renderProducts();

}


function saveWishlist() {

    localStorage.setItem(
        "kisanFreshWishlist",
        JSON.stringify(wishlist)
    );

}


function updateWishlistUI() {

    const count =
        document.getElementById("wishlistCount");

    const container =
        document.getElementById("wishlistItems");

    const empty =
        document.getElementById("wishlistEmpty");


    if (count) {

        count.textContent =
            wishlist.length;

        count.style.display =
            wishlist.length > 0
                ? "grid"
                : "none";

    }


    if (!container) {
        return;
    }


    const items =
        products.filter(
            product =>
                wishlist.includes(product.id)
        );


    if (items.length === 0) {

        container.innerHTML = "";

        if (empty) {
            empty.style.display = "block";
        }

        return;

    }


    if (empty) {
        empty.style.display = "none";
    }


    container.innerHTML =
        items.map(product => `

            <div class="wishlist-item">

                <div class="wishlist-item-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </div>

                <div class="wishlist-item-info">

                    <h4>
                        ${
                            currentLanguage === "mr"
                                ? product.marathi
                                : product.name
                        }
                    </h4>

                    <span>
                        ₹${product.price} / ${product.unit}
                    </span>

                </div>

                <div class="wishlist-item-actions">

                    <button
                        data-wishlist-cart="${product.id}"
                        title="Add to cart"
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>

                    <button
                        data-remove-wishlist="${product.id}"
                        title="Remove"
                    >
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

            </div>

        `).join("");


    container
        .querySelectorAll(
            "[data-wishlist-cart]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    addToCart(
                        Number(
                            button.dataset.wishlistCart
                        )
                    );

                }
            );

        });


    container
        .querySelectorAll(
            "[data-remove-wishlist]"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    toggleWishlist(
                        Number(
                            button.dataset.removeWishlist
                        )
                    );

                }
            );

        });

}


function openWishlist() {

    updateWishlistUI();

    document
        .getElementById("wishlistDrawer")
        ?.classList.add("show");

    document
        .getElementById("drawerOverlay")
        ?.classList.add("show");

    document.body.classList.add(
        "drawer-open"
    );

}


function closeWishlist() {

    document
        .getElementById("wishlistDrawer")
        ?.classList.remove("show");

    document
        .getElementById("drawerOverlay")
        ?.classList.remove("show");

    document.body.classList.remove(
        "drawer-open"
    );

}


/* =========================================================
   17. CHECKOUT
   ========================================================= */

function setupCheckout() {

    const checkoutForm =
        document.getElementById("checkoutForm");

    if (!checkoutForm) {
        return;
    }


    checkoutForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            placeOrder();

        }
    );


    document.querySelectorAll(
        ".payment-option"
    ).forEach(option => {

        option.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".payment-option"
                    )
                    .forEach(item => {

                        item.classList.remove(
                            "active"
                        );

                    });

                option.classList.add("active");

            }
        );

    });

}


function openCheckout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty.",
            "error"
        );

        return;

    }


    closeCart();

    renderCheckout();

    document
        .getElementById("checkoutModal")
        ?.classList.add("show");

    document.body.classList.add(
        "modal-open"
    );

}


function renderCheckout() {

    const container =
        document.getElementById(
            "checkoutItems"
        );

    const totalElement =
        document.getElementById(
            "checkoutTotal"
        );


    const items =
        getCartDetails();


    if (container) {

        container.innerHTML =
            items.map(item => `

                <div class="checkout-item">

                    <div class="checkout-item-name">

                        <strong>
                            ${
                                currentLanguage === "mr"
                                    ? item.marathi
                                    : item.name
                            }
                        </strong>

                        <span>
                            × ${item.quantity}
                        </span>

                    </div>

                    <strong>
                        ₹${item.subtotal}
                    </strong>

                </div>

            `).join("");

    }


    const subtotal =
        calculateCartTotal();

    const delivery =
        subtotal >= 499 ? 0 : 40;

    const total =
        subtotal + delivery;


    const subtotalElement =
        document.getElementById(
            "checkoutSubtotal"
        );

    const deliveryElement =
        document.getElementById(
            "checkoutDelivery"
        );


    if (subtotalElement) {

        subtotalElement.textContent =
            `₹${subtotal}`;

    }

    if (deliveryElement) {

        deliveryElement.textContent =
            delivery === 0
                ? "FREE"
                : `₹${delivery}`;

    }

    if (totalElement) {

        totalElement.textContent =
            `₹${total}`;

    }

}


function placeOrder() {

    const checkoutForm =
        document.getElementById("checkoutForm");

    if (!checkoutForm) {
        return;
    }


    const formData =
        new FormData(checkoutForm);


    const name =
        formData.get("name");

    const phone =
        formData.get("phone");

    const address =
        formData.get("address");

    const city =
        formData.get("city");


    if (
        !name ||
        !phone ||
        !address ||
        !city
    ) {

        showToast(
            "Please complete your delivery details.",
            "error"
        );

        return;

    }


    const payment =
        formData.get("payment") || "cod";


    const subtotal =
        calculateCartTotal();

    const delivery =
        subtotal >= 499 ? 0 : 40;

    const total =
        subtotal + delivery;


    const order = {

        id:
            "KF" +
            Date.now()
                .toString()
                .slice(-7),

        date:
            new Date().toLocaleDateString(
                "en-IN"
            ),

        items:
            getCartDetails(),

        customer: {

            name,
            phone,
            address,
            city

        },

        payment,

        total,

        status: "Confirmed"

    };


    orders.unshift(order);


    localStorage.setItem(
        "kisanFreshOrders",
        JSON.stringify(orders)
    );


    cart = [];

    saveCart();

    updateCartUI();


    closeModal(
        "checkoutModal"
    );


    showToast(
        `Order ${order.id} placed successfully!`,
        "success"
    );


    setTimeout(() => {

        openOrders();

    }, 700);

}


/* =========================================================
   18. PROFILE
   ========================================================= */

function setupProfile() {

    const profileButton =
        document.getElementById("profileBtn");

    const userMenuButton =
        document.getElementById("userMenuBtn");

    const userDropdown =
        document.getElementById("userDropdown");

    const profileClose =
        document.getElementById("profileClose");

    const logoutButton =
        document.getElementById("logoutBtn");


    profileButton?.addEventListener(
        "click",
        openProfile
    );


    userMenuButton?.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            userDropdown?.classList.toggle(
                "show"
            );

        }
    );


    profileClose?.addEventListener(
        "click",
        () => closeModal("profileModal")
    );


    logoutButton?.addEventListener(
        "click",
        logoutUser
    );


    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.closest(
                    ".header-actions"
                )
            ) {

                userDropdown?.classList.remove(
                    "show"
                );

            }

        }
    );


    updateUserUI();

}


function updateUserUI() {

    const user =
        JSON.parse(
            localStorage.getItem(
                "kisanFreshUser"
            )
        );


    if (!user) {
        return;
    }


    const userName =
        document.getElementById("userName");

    const profileName =
        document.getElementById("profileName");

    const profileEmail =
        document.getElementById("profileEmail");

    const orderCount =
        document.getElementById("profileOrderCount");

    const cartCount =
        document.getElementById("profileCartCount");


    if (userName) {
        userName.textContent =
            user.name;
    }

    if (profileName) {
        profileName.textContent =
            user.name;
    }

    if (profileEmail) {
        profileEmail.textContent =
            user.email;
    }

    if (orderCount) {
        orderCount.textContent =
            orders.length;
    }

    if (cartCount) {

        cartCount.textContent =
            cart.reduce(
                (sum, item) =>
                    sum + item.quantity,
                0
            );

    }

}


function openProfile() {

    updateUserUI();

    document
        .getElementById("userDropdown")
        ?.classList.remove("show");

    document
        .getElementById("profileModal")
        ?.classList.add("show");

    document.body.classList.add(
        "modal-open"
    );

}


/* =========================================================
   19. ORDERS
   ========================================================= */

function setupOrders() {

    const ordersButton =
        document.getElementById("ordersBtn");

    const ordersClose =
        document.getElementById("ordersClose");


    ordersButton?.addEventListener(
        "click",
        openOrders
    );


    ordersClose?.addEventListener(
        "click",
        () => closeModal("ordersModal")
    );

}


function openOrders() {

    document
        .getElementById("userDropdown")
        ?.classList.remove("show");

    renderOrders();

    document
        .getElementById("ordersModal")
        ?.classList.add("show");

    document.body.classList.add(
        "modal-open"
    );

}


function renderOrders() {

    const container =
        document.getElementById("ordersList");

    const empty =
        document.getElementById("ordersEmpty");


    if (!container) {
        return;
    }


    if (orders.length === 0) {

        container.innerHTML = "";

        if (empty) {
            empty.style.display = "block";
        }

        return;

    }


    if (empty) {
        empty.style.display = "none";
    }


    container.innerHTML =
        orders.map(order => `

            <div class="order-card">

                <div class="order-top">

                    <div>

                        <div class="order-id">
                            ${order.id}
                        </div>

                        <div class="order-date">
                            ${order.date}
                        </div>

                    </div>

                    <span class="order-status">
                        ${order.status}
                    </span>

                </div>


                <div class="order-details">

                    <span>
                        ${
                            order.items.length
                        } item(s)
                    </span>

                    <span>
                        ${
                            order.payment === "cod"
                                ? "Cash on Delivery"
                                : "Online Payment"
                        }
                    </span>

                    <span class="order-total">
                        ₹${order.total}
                    </span>

                </div>

            </div>

        `).join("");

}


/* =========================================================
   20. NEWSLETTER
   ========================================================= */

function setupNewsletter() {

    const form =
        document.getElementById(
            "newsletterForm"
        );

    if (!form) {
        return;
    }


    form.addEventListener(
        "submit",
        event => {

            event.preventDefault();

            const input =
                form.querySelector(
                    "input[type='email']"
                );


            if (
                !input ||
                !input.value.trim()
            ) {

                showToast(
                    "Please enter your email.",
                    "error"
                );

                return;

            }


            showToast(
                "Thank you for subscribing!",
                "success"
            );


            input.value = "";

        }
    );

}


/* =========================================================
   21. MODALS
   ========================================================= */

function setupModalClosing() {

    document.querySelectorAll(
        "[data-close-modal]"
    ).forEach(button => {

        button.addEventListener(
            "click",
            () => {

                closeModal(
                    button.dataset.closeModal
                );

            }
        );

    });


    document
        .querySelectorAll(".modal-overlay")
        .forEach(modal => {

            modal.addEventListener(
                "click",
                event => {

                    if (
                        event.target === modal
                    ) {

                        closeModal(
                            modal.id
                        );

                    }

                }
            );

        });


    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeAllOverlays();

            }

        }
    );

}


function closeModal(modalId) {

    document
        .getElementById(modalId)
        ?.classList.remove("show");

    document.body.classList.remove(
        "modal-open"
    );

}


function closeAllOverlays() {

    closeAllDrawers();

    document
        .querySelectorAll(".modal-overlay")
        .forEach(modal => {

            modal.classList.remove("show");

        });

    document
        .querySelectorAll(".user-dropdown")
        .forEach(dropdown => {

            dropdown.classList.remove(
                "show"
            );

        });

    document.body.classList.remove(
        "modal-open"
    );

}


/* =========================================================
   22. TOAST
   ========================================================= */

function showToast(
    message,
    type = "info"
) {

    const container =
        document.getElementById(
            "toastContainer"
        );


    if (!container) {
        return;
    }


    const icons = {

        success:
            "fa-solid fa-circle-check",

        error:
            "fa-solid fa-circle-exclamation",

        info:
            "fa-solid fa-circle-info"

    };


    const toast =
        document.createElement("div");


    toast.className =
        `toast ${type}`;


    toast.innerHTML = `

        <i class="${icons[type]}"></i>

        <span>
            ${message}
        </span>

    `;


    container.appendChild(toast);


    setTimeout(() => {

        toast.style.animation =
            "toastOut 0.3s ease forwards";

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, 2800);

}


/* =========================================================
   23. SCROLL TOP
   ========================================================= */

function setupScrollTop() {

    const button =
        document.getElementById(
            "scrollTopBtn"
        );


    if (!button) {
        return;
    }


    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                button.classList.add("show");

            } else {

                button.classList.remove(
                    "show"
                );

            }

        }
    );


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   24. GLOBAL IMAGE ERROR HANDLING
   ========================================================= */

document.addEventListener(
    "error",
    event => {

        if (
            event.target.tagName === "IMG"
        ) {

            event.target.style.objectFit =
                "cover";

        }

    },
    true
);


/* =========================================================
   25. UPDATE PROFILE AFTER CART CHANGES
   ========================================================= */

setInterval(() => {

    updateUserUI();

}, 1000);


/* =========================================================
   END OF KISANFRESH SCRIPT
   ========================================================= */