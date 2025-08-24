// Shopping cart functionality for Baskets of Joy website
class ShoppingCart {
    constructor() {
        this.items = this.loadCartFromStorage();
        this.updateCartDisplay();
    }
    
    // Load cart from localStorage
    loadCartFromStorage() {
        const savedCart = localStorage.getItem('basketsOfJoyCart');
        return savedCart ? JSON.parse(savedCart) : [];
    }
    
    // Save cart to localStorage
    saveCartToStorage() {
        localStorage.setItem('basketsOfJoyCart', JSON.stringify(this.items));
    }
    
    // Add item to cart
    addItem(product) {
        const existingItem = this.items.find(item => item.id === product.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...product,
                quantity: 1
            });
        }
        
        this.saveCartToStorage();
        this.updateCartDisplay();
        this.showAddToCartFeedback(product.name);
    }
    
    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCartToStorage();
        this.updateCartDisplay();
    }
    
    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCartToStorage();
                this.updateCartDisplay();
            }
        }
    }
    
    // Get total items count
    getTotalItems() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }
    
    // Get total price
    getTotalPrice() {
        return this.items.reduce((total, item) => {
            const price = parseFloat(item.price.toString().replace(/[^0-9.-]/g, ''));
            return total + (price * item.quantity);
        }, 0);
    }
    
    // Update cart display
    updateCartDisplay() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.getTotalItems();
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'block' : 'none';
        }
    }
    
    // Show add to cart feedback
    showAddToCartFeedback(productName) {
        const notification = document.createElement('div');
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 10px;">
                <i class="fas fa-check-circle" style="color: #10b981;"></i>
                <span>${productName} added to cart!</span>
            </div>
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: 'white',
            color: '#333',
            padding: '15px 20px',
            borderRadius: '10px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            zIndex: '10000',
            transform: 'translateX(400px)',
            transition: 'transform 0.3s ease',
            border: '2px solid #10b981'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
        
        // Animate cart icon
        const cartIcon = document.querySelector('.cart-link');
        if (cartIcon) {
            cartIcon.style.transform = 'scale(1.2)';
            cartIcon.style.color = '#d2691e';
            setTimeout(() => {
                cartIcon.style.transform = 'scale(1)';
                cartIcon.style.color = '';
            }, 300);
        }
    }
    
    // Clear cart
    clearCart() {
        this.items = [];
        this.saveCartToStorage();
        this.updateCartDisplay();
    }
}

// Initialize cart when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.cart = new ShoppingCart();
});

// Product data (for demonstration)
const products = {
    1: {
        id: 1,
        name: 'Gourmet Joy Basket',
        price: '₹12,499',
        image: 'images/products/hamper-1.jpg',
        description: 'A delightful selection of artisanal treats and fine wines to savor'
    },
    2: {
        id: 2,
        name: 'Blissful Spa Basket',
        price: '₹7,299',
        image: 'images/products/hamper-2.jpg',
        description: 'Luxurious spa essentials to bring tranquility and joy'
    },
    3: {
        id: 3,
        name: 'Bundle of Joy Basket',
        price: '₹5,899',
        image: 'images/products/hamper-3.jpg',
        description: 'Perfect welcome gift to celebrate new life\'s precious moments'
    }
};

// Enhanced add to cart function
function addToCart(productId) {
    const product = products[productId];
    if (product && window.cart) {
        window.cart.addItem(product);
    }
}