// Product management and display functionality
class ProductManager {
    constructor() {
        this.products = [
            {
                id: 1,
                name: 'Gourmet Joy Basket',
                price: '₹12,499',
                image: 'images/products/hamper-1.jpg',
                description: 'A delightful selection of artisanal treats and fine wines to savor',
                category: 'gourmet',
                rating: 5,
                reviews: 24,
                featured: true
            },
            {
                id: 2,
                name: 'Blissful Spa Basket',
                price: '₹7,299',
                image: 'images/products/hamper-2.jpg',
                description: 'Luxurious spa essentials to bring tranquility and joy',
                category: 'spa',
                rating: 5,
                reviews: 18,
                featured: true
            },
            {
                id: 3,
                name: 'Bundle of Joy Basket',
                price: '₹5,899',
                image: 'images/products/hamper-3.jpg',
                description: 'Perfect welcome gift to celebrate new life\'s precious moments',
                category: 'baby',
                rating: 5,
                reviews: 31,
                featured: true
            },
            {
                id: 4,
                name: 'Corporate Excellence Hamper',
                price: '₹15,999',
                image: 'images/products/hamper-4.jpg',
                description: 'Professional gift hamper perfect for corporate occasions',
                category: 'corporate',
                rating: 5,
                reviews: 12,
                featured: false
            },
            {
                id: 5,
                name: 'Sweet Celebrations Basket',
                price: '₹4,599',
                image: 'images/products/hamper-5.jpg',
                description: 'Delightful collection of chocolates and sweet treats',
                category: 'sweets',
                rating: 4,
                reviews: 28,
                featured: false
            },
            {
                id: 6,
                name: 'Tea & Coffee Connoisseur',
                price: '₹8,299',
                image: 'images/products/hamper-6.jpg',
                description: 'Premium selection of teas and coffees for the discerning palate',
                category: 'beverages',
                rating: 5,
                reviews: 15,
                featured: false
            }
        ];
        
        this.init();
    }
    
    init() {
        this.displayFeaturedProducts();
        this.setupProductInteractions();
    }
    
    // Display featured products on homepage
    displayFeaturedProducts() {
        const featuredContainer = document.getElementById('featured-products');
        if (!featuredContainer) return;
        
        const featuredProducts = this.products.filter(product => product.featured);
        featuredContainer.innerHTML = this.generateProductsHTML(featuredProducts);
    }
    
    // Generate HTML for products
    generateProductsHTML(products) {
        return products.map(product => `
            <div class="product-card" data-product-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="product-placeholder" style="display: none;">
                        <i class="fas fa-gift fa-3x"></i>
                    </div>
                    <div class="product-overlay">
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">${product.price}</div>
                    <div class="product-rating">
                        ${this.generateStars(product.rating)}
                        <span>(${product.reviews} reviews)</span>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Generate star rating HTML
    generateStars(rating) {
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= rating) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }
        return starsHTML;
    }
    
    // Setup product interactions
    setupProductInteractions() {
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                const productId = parseInt(e.target.getAttribute('data-id'));
                this.handleAddToCart(productId);
            }
        });
        
        // Add hover effects for product cards
        document.addEventListener('mouseover', (e) => {
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                this.animateProductCard(productCard, true);
            }
        });
        
        document.addEventListener('mouseout', (e) => {
            const productCard = e.target.closest('.product-card');
            if (productCard) {
                this.animateProductCard(productCard, false);
            }
        });
    }
    
    // Handle add to cart action
    handleAddToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (product && window.cart) {
            window.cart.addItem(product);
        }
    }
    
    // Animate product card on hover
    animateProductCard(card, isHover) {
        if (isHover) {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        }
    }
    
    // Filter products by category
    filterProducts(category) {
        if (category === 'all') {
            return this.products;
        }
        return this.products.filter(product => product.category === category);
    }
    
    // Search products
    searchProducts(query) {
        const searchTerm = query.toLowerCase();
        return this.products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    
    // Get product by ID
    getProduct(id) {
        return this.products.find(product => product.id === parseInt(id));
    }
}

// Initialize product manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.productManager = new ProductManager();
});

// Product quick view functionality
function showProductQuickView(productId) {
    const product = window.productManager?.getProduct(productId);
    if (!product) return;
    
    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <div class="modal-body">
                    <div class="modal-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="modal-details">
                        <h2>${product.name}</h2>
                        <p>${product.description}</p>
                        <div class="modal-price">${product.price}</div>
                        <div class="modal-rating">
                            ${window.productManager.generateStars(product.rating)}
                            <span>(${product.reviews} reviews)</span>
                        </div>
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal styles
    const style = document.createElement('style');
    style.textContent = `
        .product-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
        }
        .modal-overlay {
            background: rgba(0,0,0,0.8);
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 800px;
            width: 100%;
            position: relative;
            overflow: hidden;
        }
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            z-index: 10001;
        }
        .modal-body {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
            padding: 2rem;
        }
        .modal-image img {
            width: 100%;
            border-radius: 10px;
        }
        .modal-details h2 {
            margin-bottom: 1rem;
            color: #333;
        }
        .modal-price {
            font-size: 1.8rem;
            font-weight: 600;
            color: #d2691e;
            margin: 1rem 0;
        }
        @media (max-width: 768px) {
            .modal-body {
                grid-template-columns: 1fr;
                padding: 1rem;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(modal);
    
    // Close modal functionality
    modal.querySelector('.modal-close').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    modal.querySelector('.modal-overlay').addEventListener('click', (e) => {
        if (e.target === modal.querySelector('.modal-overlay')) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
}