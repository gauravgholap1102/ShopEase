/**
 * ShopEase - Main Application JS
 * Handles common UI features and page-specific dynamic rendering.
 */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initializations
    initTheme();
    initLoader();
    initMobileNav();
    initScrollToTop();
    updateCartBadge();

    // Listen for cart updates to update navbar badge
    window.addEventListener("cartUpdated", updateCartBadge);

    // 2. Page Specific Router/Loader
    const pageType = getPageType();
    if (pageType === "home") {
        initHomePage();
    } else if (pageType === "products") {
        initProductsPage();
    } else if (pageType === "cart") {
        initCartPage();
    } else if (pageType === "about") {
        initAboutPage();
    } else if (pageType === "contact") {
        initContactPage();
    }
});

/**
 * Identify current page based on file name in URL
 */
function getPageType() {
    const path = window.location.pathname;
    const page = path.split("/").pop();
    if (page === "index.html" || page === "") return "home";
    if (page.includes("products.html")) return "products";
    if (page.includes("cart.html")) return "cart";
    if (page.includes("about.html")) return "about";
    if (page.includes("contact.html")) return "contact";
    return "home"; // Fallback
}

/**
 * Dark/Light Mode Theme Toggle
 */
function initTheme() {
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (!themeToggleBtn) return;

    // Toggle click handler
    themeToggleBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("shopease_theme", isDark ? "dark" : "light");
        updateThemeIcon(isDark);
    });

    // Check saved theme
    const savedTheme = localStorage.getItem("shopease_theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
        updateThemeIcon(true);
    } else {
        document.body.classList.remove("dark-mode");
        updateThemeIcon(false);
    }
}

function updateThemeIcon(isDark) {
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (!themeToggleBtn) return;
    
    if (isDark) {
        // Moon to Sun icon
        themeToggleBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="5"></circle>
                <line x1="12" y1="1" x2="12" y2="3"></line>
                <line x1="12" y1="21" x2="12" y2="23"></line>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                <line x1="1" y1="12" x2="3" y2="12"></line>
                <line x1="21" y1="12" x2="23" y2="12"></line>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
        `;
        themeToggleBtn.setAttribute("aria-label", "Switch to Light Mode");
    } else {
        // Sun to Moon icon
        themeToggleBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
        `;
        themeToggleBtn.setAttribute("aria-label", "Switch to Dark Mode");
    }
}

/**
 * Loading Page Animation
 */
function initLoader() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("fade-out");
            loader.addEventListener("transitionend", () => {
                loader.style.display = "none";
            });
        }, 300); // Small delay for visual pleasure
    });
    
    // Safety check: remove loader if window load doesn't trigger in 3 seconds
    setTimeout(() => {
        if (loader && loader.style.display !== "none") {
            loader.classList.add("fade-out");
            setTimeout(() => loader.style.display = "none", 400);
        }
    }, 3000);
}

/**
 * Responsive Mobile Menu Toggler
 */
function initMobileNav() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const header = document.querySelector(".header");

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
            navToggle.setAttribute("aria-expanded", !isExpanded);
            navMenu.classList.toggle("active");
            navToggle.classList.toggle("open");
        });

        // Close menu when clicking navigation links
        navMenu.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                navToggle.classList.remove("open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // Sticky Header Scroll effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            header.classList.add("sticky");
        } else {
            header.classList.remove("sticky");
        }
    });
}

/**
 * Scroll-to-Top Button Behavior
 */
function initScrollToTop() {
    const scrollBtn = document.getElementById("scroll-to-top");
    if (!scrollBtn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            scrollBtn.classList.add("show");
        } else {
            scrollBtn.classList.remove("show");
        }
    });

    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/**
 * Sync Navigation Badge with Live Cart Item Count
 */
function updateCartBadge() {
    const cartBadge = document.getElementById("cart-count-badge");
    if (!cartBadge) return;
    
    const count = window.ShopCart.getTotalCount();
    if (count > 0) {
        cartBadge.innerText = count;
        cartBadge.style.display = "flex";
        
        // Dynamic bouncy pop animation
        cartBadge.classList.add("pop");
        cartBadge.addEventListener("animationend", () => {
            cartBadge.classList.remove("pop");
        }, { once: true });
    } else {
        cartBadge.style.display = "none";
    }
}

/**
 * Generate Star Rating HTML
 */
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    
    let starsHtml = "";
    
    // Full stars
    for (let i = 0; i < fullStars; i++) {
        starsHtml += `<svg class="star full" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
    }
    // Half star
    if (halfStar) {
        starsHtml += `
            <svg class="star half" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none">
                <defs>
                    <linearGradient id="halfGrad">
                        <stop offset="50%" stop-color="currentColor"/>
                        <stop offset="50%" stop-color="transparent"/>
                    </linearGradient>
                </defs>
                <polygon fill="url(#halfGrad)" points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
        `;
    }
    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
        starsHtml += `<svg class="star empty" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
    }

    return starsHtml;
}

/* ==========================================================================
   Home Page Logic
   ========================================================================== */
function initHomePage() {
    // 1. Render Featured Products (first 4 items)
    const featuredGrid = document.getElementById("featured-products-grid");
    if (featuredGrid) {
        const featuredProducts = window.shopProducts.slice(0, 4);
        featuredGrid.innerHTML = featuredProducts.map(p => createProductCardHtml(p)).join("");
    }

    // 2. Render Best Sellers (3 highly-rated items)
    const bestSellersGrid = document.getElementById("best-sellers-grid");
    if (bestSellersGrid) {
        const bestSellers = [...window.shopProducts]
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4);
        bestSellersGrid.innerHTML = bestSellers.map(p => createProductCardHtml(p)).join("");
    }

    // 3. Testimonials Carousel Slider
    const testimonialTrack = document.querySelector(".testimonials-track");
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const prevBtn = document.getElementById("testimonial-prev");
    const nextBtn = document.getElementById("testimonial-next");
    
    if (testimonialTrack && testimonialCards.length && prevBtn && nextBtn) {
        let index = 0;
        
        const updateSlider = () => {
            const width = testimonialCards[0].clientWidth;
            testimonialTrack.style.transform = `translateX(${-index * (width + 30)}px)`; // 30px is gap
        };

        nextBtn.addEventListener("click", () => {
            index = (index + 1) % testimonialCards.length;
            updateSlider();
        });

        prevBtn.addEventListener("click", () => {
            index = (index - 1 + testimonialCards.length) % testimonialCards.length;
            updateSlider();
        });

        // Resize listener to keep carousel centered
        window.addEventListener("resize", updateSlider);
    }

    // 4. Newsletter Form Handle
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type='email']");
            if (emailInput && emailInput.value.trim()) {
                window.ShopCart.showToast(`Thank you for subscribing, ${emailInput.value}! 🎉`);
                emailInput.value = "";
            }
        });
    }
}

/**
 * Generate standard HTML card for products
 */
function createProductCardHtml(p) {
    return `
        <div class="product-card" data-id="${p.id}">
            <div class="product-card-img-wrapper">
                <img src="${p.image}" alt="${p.title}" class="product-card-img" loading="lazy">
                <span class="product-card-category">${p.category.replace("-", " ")}</span>
            </div>
            <div class="product-card-info">
                <h3 class="product-card-title">${p.title}</h3>
                <div class="product-card-rating">
                    <div class="stars">${renderStars(p.rating)}</div>
                    <span class="rating-value">${p.rating} (${p.ratingCount})</span>
                </div>
                <p class="product-card-desc">${p.description.substring(0, 70)}...</p>
                <div class="product-card-bottom">
                    <span class="product-card-price">$${p.price.toFixed(2)}</span>
                    <button class="btn btn-primary add-to-cart-btn" onclick="window.ShopCart.addItem(${p.id})">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"><circle cx="20" cy="21" r="1"><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
}

/* ==========================================================================
   Products Page Logic
   ========================================================================== */
function initProductsPage() {
    const productsGrid = document.getElementById("products-grid");
    const searchInput = document.getElementById("search-products");
    const sortSelect = document.getElementById("sort-products");
    const filterButtons = document.querySelectorAll(".filter-btn");
    
    if (!productsGrid) return;

    let activeCategory = "all";
    let searchQuery = "";
    let activeSort = "default";

    // Initial render
    renderFilteredProducts();

    // 1. Search binding
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderFilteredProducts();
        });
    }

    // 2. Sort binding
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            activeSort = e.target.value;
            renderFilteredProducts();
        });
    }

    // 3. Filter category binding
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderFilteredProducts();
        });
    });

    function renderFilteredProducts() {
        // Filter
        let displayList = window.shopProducts.filter(p => {
            const matchesCategory = activeCategory === "all" || p.category === activeCategory;
            const matchesSearch = p.title.toLowerCase().includes(searchQuery) || 
                                  p.description.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        // Sort
        if (activeSort === "price-low") {
            displayList.sort((a, b) => a.price - b.price);
        } else if (activeSort === "price-high") {
            displayList.sort((a, b) => b.price - a.price);
        } else if (activeSort === "rating") {
            displayList.sort((a, b) => b.rating - a.rating);
        }

        // Render
        if (displayList.length > 0) {
            productsGrid.innerHTML = displayList.map(p => createProductCardHtml(p)).join("");
        } else {
            productsGrid.innerHTML = `
                <div class="no-products">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line></svg>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search keywords.</p>
                </div>
            `;
        }
    }
}

/* ==========================================================================
   Cart Page Logic
   ========================================================================== */
function initCartPage() {
    const cartList = document.getElementById("cart-items-list");
    const emptyState = document.getElementById("cart-empty-state");
    const populatedState = document.getElementById("cart-populated-state");
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryTax = document.getElementById("summary-tax");
    const summaryShipping = document.getElementById("summary-shipping");
    const summaryTotal = document.getElementById("summary-total");
    const clearCartBtn = document.getElementById("clear-cart-btn");
    const checkoutForm = document.getElementById("checkout-form");
    const checkoutBtn = document.getElementById("checkout-btn");

    if (!cartList) return;

    // Initial render
    renderCart();

    // Listen to local changes
    window.addEventListener("cartUpdated", renderCart);

    if (clearCartBtn) {
        clearCartBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to empty your cart?")) {
                window.ShopCart.clear();
            }
        });
    }

    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            // Perform basic mock form validation
            const name = document.getElementById("checkout-name").value.trim();
            const email = document.getElementById("checkout-email").value.trim();
            const address = document.getElementById("checkout-address").value.trim();
            
            if (name && email && address) {
                // Perform successful checkout order
                window.ShopCart.showToast(`Order placed successfully! Thank you for shopping, ${name}. 🛍️`);
                window.ShopCart.clear();
                
                // Show custom modal or success visual state
                populatedState.style.display = "none";
                emptyState.style.display = "flex";
                emptyState.innerHTML = `
                    <div class="checkout-success-msg">
                        <svg class="success-icon" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        <h2>Thank You For Your Order!</h2>
                        <p>Your order has been placed successfully. A confirmation email has been sent to <strong>${email}</strong>.</p>
                        <a href="products.html" class="btn btn-primary mt-4">Continue Shopping</a>
                    </div>
                `;
            }
        });
    }

    function renderCart() {
        const items = window.ShopCart.getItems();

        if (items.length === 0) {
            emptyState.style.display = "flex";
            populatedState.style.display = "none";
        } else {
            emptyState.style.display = "none";
            populatedState.style.display = "grid";

            // Render table/list of items
            cartList.innerHTML = items.map(item => `
                <div class="cart-item" data-id="${item.id}">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.title}">
                    </div>
                    <div class="cart-item-details">
                        <h4 class="cart-item-title">${item.title}</h4>
                        <span class="cart-item-category">${item.category.replace("-", " ")}</span>
                        <div class="cart-item-price-mobile">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <div class="quantity-controller">
                            <button class="qty-btn dec" onclick="adjustQty(${item.id}, -1)">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </button>
                            <input type="number" class="qty-input" value="${item.quantity}" min="1" onchange="inputQty(event, ${item.id})">
                            <button class="qty-btn inc" onclick="adjustQty(${item.id}, 1)">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                            </button>
                        </div>
                    </div>
                    <div class="cart-item-subtotal">$${(item.price * item.quantity).toFixed(2)}</div>
                    <div class="cart-item-remove">
                        <button class="remove-btn" onclick="window.ShopCart.removeItem(${item.id})" aria-label="Remove item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                        </button>
                    </div>
                </div>
            `).join("");

            // Compute summary
            const subtotal = window.ShopCart.getSubtotal();
            const tax = subtotal * 0.08; // 8% tax
            const shipping = subtotal > 150 ? 0.00 : 15.00; // Free shipping above $150
            const total = subtotal + tax + shipping;

            // Render summary elements
            summarySubtotal.innerText = `$${subtotal.toFixed(2)}`;
            summaryTax.innerText = `$${tax.toFixed(2)}`;
            summaryShipping.innerText = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
            summaryTotal.innerText = `$${total.toFixed(2)}`;
        }
    }
}

// Global Quantity adjust functions mapped in cart.html template buttons
window.adjustQty = function(productId, change) {
    const items = window.ShopCart.getItems();
    const item = items.find(i => i.id === productId);
    if (item) {
        const newQty = item.quantity + change;
        window.ShopCart.updateQuantity(productId, newQty);
    }
};

window.inputQty = function(event, productId) {
    const qty = parseInt(event.target.value);
    if (!isNaN(qty) && qty > 0) {
        window.ShopCart.updateQuantity(productId, qty);
    } else {
        event.target.value = 1;
        window.ShopCart.updateQuantity(productId, 1);
    }
};

/* ==========================================================================
   About Page Logic
   ========================================================================== */
function initAboutPage() {
    // Scroll fade in transitions or statistics counter increments
    const stats = document.querySelectorAll(".stat-number");
    if (stats.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute("data-target"));
                    let count = 0;
                    const speed = target / 50; // speed of counters
                    
                    const updateCount = () => {
                        if (count < target) {
                            count = Math.ceil(count + speed);
                            if (count > target) count = target;
                            entry.target.innerText = count + (entry.target.getAttribute("data-suffix") || "");
                            setTimeout(updateCount, 30);
                        }
                    };
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));
    }
}

/* ==========================================================================
   Contact Page Logic
   ========================================================================== */
function initContactPage() {
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Visual validation checks
            let isValid = true;
            const name = document.getElementById("contact-name");
            const email = document.getElementById("contact-email");
            const subject = document.getElementById("contact-subject");
            const message = document.getElementById("contact-message");

            [name, email, subject, message].forEach(input => {
                if (!input.value.trim()) {
                    input.classList.add("error");
                    isValid = false;
                } else {
                    input.classList.remove("error");
                }
                
                // Clear errors on keydown
                input.addEventListener("input", () => {
                    input.classList.remove("error");
                });
            });

            if (isValid) {
                window.ShopCart.showToast("Message sent successfully! We will get back to you shortly. ✉️");
                contactForm.reset();
            } else {
                window.ShopCart.showToast("Please fill in all fields.");
            }
        });
    }
}
