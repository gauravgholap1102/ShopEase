/**
 * ShopEase - Global Cart Logic
 * Uses Local Storage for persistence and custom events for reactivity.
 */

const Cart = {
    // Key for local storage
    STORAGE_KEY: "shopease_cart",

    // Get current cart items
    getItems() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error("Error reading cart from localStorage", error);
            return [];
        }
    },

    // Save cart items
    save(items) {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
            // Dispatch a custom event to notify other scripts/pages of updates
            window.dispatchEvent(new CustomEvent("cartUpdated", { detail: items }));
        } catch (error) {
            console.error("Error saving cart to localStorage", error);
        }
    },

    // Add item to cart
    addItem(productId, quantity = 1) {
        const items = this.getItems();
        const product = window.shopProducts.find(p => p.id === productId);
        
        if (!product) {
            console.error(`Product with ID ${productId} not found.`);
            return false;
        }

        const existingItemIndex = items.findIndex(item => item.id === productId);

        if (existingItemIndex > -1) {
            items[existingItemIndex].quantity += quantity;
        } else {
            items.push({
                id: product.id,
                title: product.title,
                price: product.price,
                category: product.category,
                image: product.image,
                quantity: quantity
            });
        }

        this.save(items);
        this.showToast(`"${product.title}" added to cart!`);
        return true;
    },

    // Update item quantity
    updateQuantity(productId, quantity) {
        let items = this.getItems();
        const index = items.findIndex(item => item.id === productId);

        if (index > -1) {
            if (quantity <= 0) {
                items.splice(index, 1);
            } else {
                items[index].quantity = quantity;
            }
            this.save(items);
        }
    },

    // Remove item from cart
    removeItem(productId) {
        let items = this.getItems();
        const product = items.find(item => item.id === productId);
        items = items.filter(item => item.id !== productId);
        this.save(items);
        if (product) {
            this.showToast(`"${product.title}" removed from cart.`);
        }
    },

    // Clear entire cart
    clear() {
        this.save([]);
        this.showToast("Cart cleared.");
    },

    // Get total items in cart
    getTotalCount() {
        return this.getItems().reduce((total, item) => total + item.quantity, 0);
    },

    // Get subtotal price
    getSubtotal() {
        return this.getItems().reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    // Helper for toast notifications
    showToast(message) {
        const container = document.getElementById("toast-container");
        if (!container) {
            // If container doesn't exist, create it dynamically
            const newContainer = document.createElement("div");
            newContainer.id = "toast-container";
            document.body.appendChild(newContainer);
        }
        
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.innerHTML = `
            <div class="toast-content">
                <svg class="toast-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                <span class="toast-message">${message}</span>
            </div>
            <button class="toast-close-btn">&times;</button>
        `;

        document.getElementById("toast-container").appendChild(toast);

        // Show toast animation
        setTimeout(() => {
            toast.classList.add("show");
        }, 10);

        // Auto close after 3 seconds
        const autoClose = setTimeout(() => {
            closeToast(toast);
        }, 3000);

        // Close button click handler
        toast.querySelector(".toast-close-btn").addEventListener("click", () => {
            clearTimeout(autoClose);
            closeToast(toast);
        });

        function closeToast(t) {
            t.classList.remove("show");
            t.classList.add("hide");
            t.addEventListener("transitionend", () => {
                t.remove();
            });
        }
    }
};

// Make Cart globally accessible
window.ShopCart = Cart;
