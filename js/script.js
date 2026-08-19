/* =========================================================
   LUMORA - MAIN JAVASCRIPT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       CART
    ===================================================== */

    let cart = JSON.parse(localStorage.getItem("lumoraCart")) || [];


    function saveCart() {
        localStorage.setItem("lumoraCart", JSON.stringify(cart));
    }


    function updateCartCount() {

        const cartCount = document.getElementById("cartCount");

        if (!cartCount) return;

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        cartCount.textContent = totalItems;
    }


    function addToCart(product) {

        const existingProduct = cart.find(
            item => item.id === product.id
        );

        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                id: product.id,
                name: product.name,
                price: Number(product.price),
                image: product.image,
                quantity: 1
            });

        }

        saveCart();
        updateCartCount();

        showNotification(
            `${product.name} added to cart`
        );
    }


    /* =====================================================
       ADD TO CART BUTTONS
    ===================================================== */

    const addButtons = document.querySelectorAll(".add-cart");

    addButtons.forEach(button => {

        button.addEventListener("click", () => {

            const product = {

                id: button.dataset.id,

                name: button.dataset.name,

                price: button.dataset.price,

                image: button.dataset.image

            };

            addToCart(product);

        });

    });


    /* =====================================================
       NOTIFICATION
    ===================================================== */

    function showNotification(message) {

        const oldNotification =
            document.querySelector(".cart-notification");

        if (oldNotification) {
            oldNotification.remove();
        }


        const notification =
            document.createElement("div");

        notification.className =
            "cart-notification";

        notification.textContent = message;


        notification.style.position = "fixed";
        notification.style.right = "20px";
        notification.style.bottom = "20px";
        notification.style.zIndex = "9999";
        notification.style.background = "#111";
        notification.style.color = "#fff";
        notification.style.padding = "15px 20px";
        notification.style.fontSize = "11px";
        notification.style.letterSpacing = "0.5px";
        notification.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.2)";


        document.body.appendChild(notification);


        setTimeout(() => {

            notification.style.opacity = "0";
            notification.style.transition =
                "opacity .3s ease";

        }, 1800);


        setTimeout(() => {

            notification.remove();

        }, 2200);

    }


    /* =====================================================
       MOBILE NAVIGATION
    ===================================================== */

    const menuToggle =
        document.getElementById("menuToggle");

    const navMenu =
        document.getElementById("navMenu");


    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", () => {

            navMenu.classList.toggle("open");

        });


        navMenu.querySelectorAll("a")
            .forEach(link => {

                link.addEventListener("click", () => {

                    navMenu.classList.remove("open");

                });

            });

    }


    /* =====================================================
       SEARCH PANEL
    ===================================================== */

    const searchBtn =
        document.getElementById("searchBtn");

    const searchPanel =
        document.getElementById("searchPanel");

    const closeSearch =
        document.getElementById("closeSearch");

    const searchInput =
        document.getElementById("searchInput");


    if (searchBtn && searchPanel) {

        searchBtn.addEventListener("click", () => {

            searchPanel.classList.add("open");

            if (searchInput) {
                setTimeout(() => {
                    searchInput.focus();
                }, 300);
            }

        });

    }


    if (closeSearch && searchPanel) {

        closeSearch.addEventListener("click", () => {

            searchPanel.classList.remove("open");

        });

    }


    /* =====================================================
       SHOP SEARCH
    ===================================================== */

    const productSearch =
        document.getElementById("productSearch");

    const productCards =
        document.querySelectorAll(
            ".shop-product-card"
        );

    const noProducts =
        document.getElementById("noProducts");

    const shopCount =
        document.getElementById("shopCount");


    function updateShopProducts() {

        if (!productCards.length) return;


        const activeFilter =
            document.querySelector(
                ".filter-btn.active"
            );


        const category =
            activeFilter
                ? activeFilter.dataset.category
                : "all";


        const searchTerm =
            productSearch
                ? productSearch.value
                    .trim()
                    .toLowerCase()
                : "";


        let visibleProducts = 0;


        productCards.forEach(card => {

            const cardCategory =
                card.dataset.category;

            const cardName =
                card.dataset.name.toLowerCase();


            const categoryMatch =
                category === "all" ||
                cardCategory === category;


            const searchMatch =
                cardName.includes(searchTerm);


            if (categoryMatch && searchMatch) {

                card.classList.remove("hidden");

                visibleProducts++;

            } else {

                card.classList.add("hidden");

            }

        });


        if (shopCount) {

            shopCount.textContent =
                `Showing ${visibleProducts} products`;

        }


        if (noProducts) {

            noProducts.style.display =
                visibleProducts === 0
                    ? "block"
                    : "none";

        }

    }


    if (productSearch) {

        productSearch.addEventListener(
            "input",
            updateShopProducts
        );

    }


    /* =====================================================
       CATEGORY FILTER
    ===================================================== */

    const filterButtons =
        document.querySelectorAll(
            ".filter-btn"
        );


    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");

            updateShopProducts();

        });

    });


    /* =====================================================
       URL CATEGORY FILTER
    ===================================================== */

    const urlParams =
        new URLSearchParams(
            window.location.search
        );

    const urlCategory =
        urlParams.get("category");


    if (urlCategory) {

        const matchingButton =
            document.querySelector(
                `.filter-btn[data-category="${urlCategory}"]`
            );


        if (matchingButton) {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            matchingButton.classList.add("active");

            updateShopProducts();

        }

    }


    /* =====================================================
       SORT PRODUCTS
    ===================================================== */

    const sortProducts =
        document.getElementById(
            "sortProducts"
        );


    const productGrid =
        document.getElementById(
            "productGrid"
        );


    if (sortProducts && productGrid) {

        sortProducts.addEventListener(
            "change",
            () => {

                const cards =
                    Array.from(
                        productGrid.querySelectorAll(
                            ".shop-product-card"
                        )
                    );


                const sortValue =
                    sortProducts.value;


                if (sortValue === "low") {

                    cards.sort(
                        (a, b) =>
                            Number(a.dataset.price) -
                            Number(b.dataset.price)
                    );

                }


                else if (sortValue === "high") {

                    cards.sort(
                        (a, b) =>
                            Number(b.dataset.price) -
                            Number(a.dataset.price)
                    );

                }


                else if (sortValue === "name") {

                    cards.sort(
                        (a, b) =>
                            a.dataset.name.localeCompare(
                                b.dataset.name
                            )
                    );

                }


                cards.forEach(card => {

                    productGrid.appendChild(card);

                });

                updateShopProducts();

            }
        );

    }


    /* =====================================================
       NEWSLETTER
    ===================================================== */

    const newsletterForm =
        document.querySelector(
            ".newsletter-form"
        );


    if (newsletterForm) {

        newsletterForm.addEventListener(
            "submit",
            event => {

                event.preventDefault();

                const input =
                    newsletterForm.querySelector(
                        "input"
                    );


                if (input && input.value.trim()) {

                    showNotification(
                        "Thanks for joining LUMORA!"
                    );

                    input.value = "";

                }

            }
        );

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateCartCount();

    updateShopProducts();

});
/* =========================================================
   PRODUCT DETAIL PAGE
========================================================= */

const productDatabase = {

    1: {
        name: "Essential Cotton Tee",
        price: 48,
        category: "CLOTHING",
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=90",
        description: "A premium everyday cotton tee designed with a clean silhouette, soft texture and timeless appeal."
    },

    2: {
        name: "Relaxed Overshirt",
        price: 96,
        category: "CLOTHING",
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=90",
        description: "A relaxed modern overshirt crafted for effortless layering and everyday versatility."
    },

    3: {
        name: "Minimal Runner",
        price: 125,
        category: "FOOTWEAR",
        tag: "FEATURED",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=90",
        description: "Minimal everyday sneakers combining a clean aesthetic with comfortable everyday wear."
    },

    4: {
        name: "Classic Linen Shirt",
        price: 82,
        category: "CLOTHING",
        tag: "ESSENTIAL",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=90",
        description: "A lightweight linen shirt with a timeless cut designed for relaxed and refined looks."
    },

    5: {
        name: "Leather Crossbody Bag",
        price: 110,
        category: "ACCESSORIES",
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=90",
        description: "A refined crossbody bag with a minimal design and practical everyday storage."
    },

    6: {
        name: "Classic White Sneaker",
        price: 115,
        category: "FOOTWEAR",
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=1200&q=90",
        description: "A clean white sneaker designed to complement everyday outfits with effortless style."
    },

    7: {
        name: "Relaxed Knit Sweater",
        price: 105,
        category: "CLOTHING",
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?auto=format&fit=crop&w=1200&q=90",
        description: "A comfortable knit sweater featuring a relaxed silhouette and premium everyday feel."
    },

    8: {
        name: "Minimal Leather Watch",
        price: 145,
        category: "ACCESSORIES",
        tag: "SIGNATURE",
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1200&q=90",
        description: "A sophisticated minimal watch with a classic leather strap and timeless dial."
    },

    9: {
        name: "Oversized Premium Hoodie",
        price: 89,
        category: "CLOTHING",
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=90",
        description: "A premium oversized hoodie designed for comfortable everyday wear and a modern silhouette."
    },

    10: {
        name: "Urban Canvas Shoe",
        price: 92,
        category: "FOOTWEAR",
        tag: "ESSENTIAL",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=1200&q=90",
        description: "A versatile canvas shoe with a simple urban design made for everyday movement."
    },

    11: {
        name: "Classic Sunglasses",
        price: 75,
        category: "ACCESSORIES",
        tag: "FEATURED",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=90",
        description: "Classic sunglasses with a clean frame and timeless styling for everyday use."
    },

    12: {
        name: "Essential Denim Jacket",
        price: 118,
        category: "CLOTHING",
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=1200&q=90",
        description: "A versatile denim jacket with a modern fit and classic styling for year-round layering."
    }

};


/* =========================================================
   GET PRODUCT ID
========================================================= */

const productParams =
    new URLSearchParams(window.location.search);

const productId =
    productParams.get("id");


/* =========================================================
   LOAD PRODUCT
========================================================= */

const currentProduct =
    productDatabase[productId];


if (currentProduct) {

    const image =
        document.getElementById("productImage");

    const name =
        document.getElementById("productName");

    const price =
        document.getElementById("productPrice");

    const category =
        document.getElementById("productCategory");

    const tag =
        document.getElementById("productTag");

    const description =
        document.getElementById("productDescription");


    if (image) {
        image.src = currentProduct.image;
        image.alt = currentProduct.name;
    }

    if (name) {
        name.textContent = currentProduct.name;
    }

    if (price) {
        price.textContent =
            `$${currentProduct.price}`;
    }

    if (category) {
        category.textContent =
            currentProduct.category;
    }

    if (tag) {
        tag.textContent =
            currentProduct.tag;
    }

    if (description) {
        description.textContent =
            currentProduct.description;
    }

}


/* =========================================================
   QUANTITY
========================================================= */

const quantityInput =
    document.getElementById("quantityInput");

const plusBtn =
    document.getElementById("plusBtn");

const minusBtn =
    document.getElementById("minusBtn");


if (plusBtn && quantityInput) {

    plusBtn.addEventListener("click", () => {

        let quantity =
            parseInt(quantityInput.value) || 1;

        if (quantity < 10) {
            quantity++;
        }

        quantityInput.value = quantity;

    });

}


if (minusBtn && quantityInput) {

    minusBtn.addEventListener("click", () => {

        let quantity =
            parseInt(quantityInput.value) || 1;

        if (quantity > 1) {
            quantity--;
        }

        quantityInput.value = quantity;

    });

}


/* =========================================================
   SIZE SELECTION
========================================================= */

const sizeButtons =
    document.querySelectorAll(".size-btn");


sizeButtons.forEach(button => {

    button.addEventListener("click", () => {

        sizeButtons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");

    });

});


/* =========================================================
   ADD PRODUCT TO CART
========================================================= */

const detailAddCart =
    document.getElementById(
        "detailAddCart"
    );


if (detailAddCart && currentProduct) {

    detailAddCart.addEventListener(
        "click",
        () => {

            let quantity =
                parseInt(
                    quantityInput.value
                ) || 1;


            let cart =
                JSON.parse(
                    localStorage.getItem(
                        "lumoraCart"
                    )
                ) || [];


            const existing =
                cart.find(
                    item =>
                        item.id === String(productId)
                );


            if (existing) {

                existing.quantity += quantity;

            } else {

                cart.push({

                    id: String(productId),

                    name: currentProduct.name,

                    price: currentProduct.price,

                    image: currentProduct.image,

                    quantity: quantity

                });

            }


            localStorage.setItem(
                "lumoraCart",
                JSON.stringify(cart)
            );


            const cartCount =
                document.getElementById(
                    "cartCount"
                );


            if (cartCount) {

                const total =
                    cart.reduce(
                        (sum, item) =>
                            sum + item.quantity,
                        0
                    );

                cartCount.textContent = total;

            }


            if (typeof showNotification === "function") {

                showNotification(
                    `${currentProduct.name} added to cart`
                );

            }

        }
    );

}


/* =========================================================
   BUY NOW
========================================================= */

const buyNow =
    document.getElementById("buyNow");


if (buyNow && currentProduct) {

    buyNow.addEventListener("click", () => {

        let quantity =
            parseInt(
                quantityInput.value
            ) || 1;


        let cart =
            JSON.parse(
                localStorage.getItem(
                    "lumoraCart"
                )
            ) || [];


        const existing =
            cart.find(
                item =>
                    item.id === String(productId)
            );


        if (existing) {

            existing.quantity += quantity;

        } else {

            cart.push({

                id: String(productId),

                name: currentProduct.name,

                price: currentProduct.price,

                image: currentProduct.image,

                quantity: quantity

            });

        }


        localStorage.setItem(
            "lumoraCart",
            JSON.stringify(cart)
        );


        window.location.href =
            "checkout.html";

    });

}
/* =========================================================
   CART PAGE
========================================================= */

const cartItemsContainer =
    document.getElementById("cartItems");

const emptyCart =
    document.getElementById("emptyCart");

const subtotalElement =
    document.getElementById("subtotal");

const shippingElement =
    document.getElementById("shipping");

const cartTotalElement =
    document.getElementById("cartTotal");

const checkoutBtn =
    document.getElementById("checkoutBtn");


/* =========================================================
   LOAD CART
========================================================= */

function getCart() {

    return JSON.parse(
        localStorage.getItem("lumoraCart")
    ) || [];

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCartData(cart) {

    localStorage.setItem(
        "lumoraCart",
        JSON.stringify(cart)
    );

}


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    if (!cartItemsContainer) {
        return;
    }


    const cart = getCart();


    cartItemsContainer.innerHTML = "";


    /* EMPTY CART */

    if (cart.length === 0) {

        cartItemsContainer.style.display =
            "none";

        if (emptyCart) {
            emptyCart.style.display =
                "block";
        }

        updateCartSummary([]);

        updateCartCounter([]);

        return;

    }


    cartItemsContainer.style.display =
        "block";


    if (emptyCart) {
        emptyCart.style.display =
            "none";
    }


    cart.forEach(item => {

        const cartItem =
            document.createElement("article");

        cartItem.className =
            "cart-item";


        const itemTotal =
            item.price * item.quantity;


        cartItem.innerHTML = `

            <div class="cart-item-image">

                <img
                    src="${item.image}"
                    alt="${item.name}">

            </div>


            <div class="cart-item-info">

                <h3>
                    ${item.name}
                </h3>

                <div class="cart-item-category">
                    LUMORA COLLECTION
                </div>

                <div class="cart-item-price">
                    $${Number(item.price).toFixed(2)}
                </div>


                <div class="cart-quantity">

                    <button
                        class="cart-minus"
                        data-id="${item.id}">

                        −

                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        class="cart-plus"
                        data-id="${item.id}">

                        +

                    </button>

                </div>

            </div>


            <div class="cart-item-total">

                <strong>
                    $${itemTotal.toFixed(2)}
                </strong>

                <button
                    class="remove-item"
                    data-id="${item.id}">

                    REMOVE

                </button>

            </div>

        `;


        cartItemsContainer.appendChild(
            cartItem
        );

    });


    updateCartSummary(cart);

    updateCartCounter(cart);


    addCartControls();

}


/* =========================================================
   CART CONTROLS
========================================================= */

function addCartControls() {

    const minusButtons =
        document.querySelectorAll(
            ".cart-minus"
        );


    const plusButtons =
        document.querySelectorAll(
            ".cart-plus"
        );


    const removeButtons =
        document.querySelectorAll(
            ".remove-item"
        );


    /* MINUS */

    minusButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    button.dataset.id;

                let cart = getCart();

                const item =
                    cart.find(
                        product =>
                            product.id === id
                    );


                if (item) {

                    item.quantity--;

                    if (item.quantity <= 0) {

                        cart =
                            cart.filter(
                                product =>
                                    product.id !== id
                            );

                    }

                }


                saveCartData(cart);

                renderCart();

            }
        );

    });


    /* PLUS */

    plusButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    button.dataset.id;

                const cart =
                    getCart();

                const item =
                    cart.find(
                        product =>
                            product.id === id
                    );


                if (item) {

                    if (item.quantity < 10) {

                        item.quantity++;

                    }

                }


                saveCartData(cart);

                renderCart();

            }
        );

    });


    /* REMOVE */

    removeButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const id =
                    button.dataset.id;


                let cart =
                    getCart();


                cart =
                    cart.filter(
                        product =>
                            product.id !== id
                    );


                saveCartData(cart);

                renderCart();

            }
        );

    });

}


/* =========================================================
   CART SUMMARY
========================================================= */

function updateCartSummary(cart) {

    if (!subtotalElement) {
        return;
    }


    let subtotal = 0;


    cart.forEach(item => {

        subtotal +=
            Number(item.price) *
            Number(item.quantity);

    });


    /*
       Free shipping over $100
       Otherwise $10
    */

    let shipping = 0;


    if (subtotal === 0) {

        shipping = 0;

    }

    else if (subtotal >= 100) {

        shipping = 0;

    }

    else {

        shipping = 10;

    }


    const total =
        subtotal + shipping;


    subtotalElement.textContent =
        `$${subtotal.toFixed(2)}`;


    if (shippingElement) {

        shippingElement.textContent =
            shipping === 0
                ? "FREE"
                : `$${shipping.toFixed(2)}`;

    }


    if (cartTotalElement) {

        cartTotalElement.textContent =
            `$${total.toFixed(2)}`;

    }

}


/* =========================================================
   CART COUNTER
========================================================= */

function updateCartCounter(cart) {

    const cartCount =
        document.getElementById(
            "cartCount"
        );


    if (!cartCount) {
        return;
    }


    const totalItems =
        cart.reduce(
            (total, item) =>
                total + Number(item.quantity),
            0
        );


    cartCount.textContent =
        totalItems;

}


/* =========================================================
   CHECKOUT BUTTON
========================================================= */

if (checkoutBtn) {

    checkoutBtn.addEventListener(
        "click",
        () => {

            const cart =
                getCart();


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                return;

            }


            window.location.href =
                "checkout.html";

        }
    );

}


/* =========================================================
   INITIALIZE CART PAGE
========================================================= */

renderCart();
/* =========================================================
   CHECKOUT PAGE
========================================================= */

const checkoutForm =
    document.getElementById("checkoutForm");

const orderItems =
    document.getElementById("orderItems");

const checkoutSubtotal =
    document.getElementById("checkoutSubtotal");

const checkoutShipping =
    document.getElementById("checkoutShipping");

const checkoutTotal =
    document.getElementById("checkoutTotal");


function loadCheckout() {

    if (!orderItems) {
        return;
    }


    const cart =
        JSON.parse(
            localStorage.getItem("lumoraCart")
        ) || [];


    /* EMPTY CART */

    if (cart.length === 0) {

        orderItems.innerHTML = `
            <p style="
                font-size:10px;
                color:#777;
                padding:20px 0;
            ">
                Your cart is empty.
            </p>
        `;

        if (checkoutSubtotal) {
            checkoutSubtotal.textContent = "$0.00";
        }

        if (checkoutShipping) {
            checkoutShipping.textContent = "$0.00";
        }

        if (checkoutTotal) {
            checkoutTotal.textContent = "$0.00";
        }

        return;
    }


    orderItems.innerHTML = "";


    let subtotal = 0;


    cart.forEach(item => {

        const itemTotal =
            Number(item.price) *
            Number(item.quantity);


        subtotal += itemTotal;


        const itemElement =
            document.createElement("div");

        itemElement.className =
            "order-item";


        itemElement.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}">

            <div class="order-item-info">

                <h3>
                    ${item.name}
                </h3>

                <p>
                    Qty: ${item.quantity}
                </p>

            </div>

            <div class="order-item-price">

                $${itemTotal.toFixed(2)}

            </div>

        `;


        orderItems.appendChild(
            itemElement
        );

    });


    let shipping = 0;


    if (subtotal > 0 && subtotal < 100) {

        shipping = 10;

    }


    const total =
        subtotal + shipping;


    checkoutSubtotal.textContent =
        `$${subtotal.toFixed(2)}`;


    checkoutShipping.textContent =
        shipping === 0
            ? "FREE"
            : `$${shipping.toFixed(2)}`;


    checkoutTotal.textContent =
        `$${total.toFixed(2)}`;

}


/* =========================================================
   PLACE ORDER
========================================================= */

if (checkoutForm) {

    checkoutForm.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const cart =
                JSON.parse(
                    localStorage.getItem(
                        "lumoraCart"
                    )
                ) || [];


            if (cart.length === 0) {

                alert(
                    "Your cart is empty."
                );

                window.location.href =
                    "shop.html";

                return;

            }


            const formData =
                new FormData(checkoutForm);


            const firstName =
                formData.get("firstName");

            const email =
                formData.get("email");


            /*
              Demo order number
            */

            const orderNumber =
                "LUM-" +
                Math.floor(
                    100000 +
                    Math.random() * 900000
                );


            /*
              Save order information
            */

            const order = {

                orderNumber:
                    orderNumber,

                customer:
                    firstName,

                email:
                    email,

                items:
                    cart,

                date:
                    new Date().toISOString()

            };


            localStorage.setItem(
                "lumoraLastOrder",
                JSON.stringify(order)
            );


            /*
              Clear cart
            */

            localStorage.removeItem(
                "lumoraCart"
            );


            /*
              Redirect
            */

            window.location.href =
                "order-success.html";

        }
    );

}


/* =========================================================
   INITIALIZE CHECKOUT
========================================================= */

loadCheckout();