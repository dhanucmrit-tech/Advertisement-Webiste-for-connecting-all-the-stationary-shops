const allProducts = [
    // Books - 10 items
    { id: 1, name: 'Oxford Notebook', price: 200, category: 'Books', image_url: 'images/ox.png', badge: 'New' },
    { id: 2, name: 'Hardcover Journal', price: 300, category: 'Books', image_url: 'images/hj.png', badge: 'Hot' },
    { id: 3, name: 'Spiral Notebook', price: 250, category: 'Books', image_url: 'images/spiral.png', badge: null },
    { id: 4, name: 'Leather Diary', price: 300, category: 'Books', image_url: 'images/ld.png', badge: 'Premium' },
    { id: 5, name: 'Sketch Book', price: 100, category: 'Books', image_url: 'images/sb.png', badge: 'Sale' },
    { id: 6, name: 'Grid Paper Notebook', price: 220, category: 'Books', image_url: 'images/gpn.png', badge: null },
    { id: 7, name: 'Planner', price: 190, category: 'Books', image_url: 'images/planner.png', badge: 'New' },
    { id: 8, name: 'Composition Book', price: 180, category: 'Books', image_url: 'images/cb.png', badge: null },
    { id: 9, name: 'Bullet Journal', price: 270, category: 'Books', image_url: 'images/bj.png', badge: 'Hot' },
    { id: 10, name: 'Executive Notebook', price: 340, category: 'Books', image_url: 'images/ej.png', badge: 'Premium' },

    // Pens - 10 items
    { id: 11, name: 'Ballpoint pen', price: 10, category: 'Pens', image_url: 'images/ball.png', badge: 'Hot' },
    { id: 12, name: 'Gel Pen', price: 20, category: 'Pens', image_url: 'images/gel.png', badge: 'New' },
    { id: 13, name: 'Fountain Pen', price: 80, category: 'Pens', image_url: 'images/fountain.png', badge: 'Premium' },
    { id: 14, name: 'Rollerball Pens', price: 75, category: 'Pens', image_url: 'images/roll.png', badge: null },
    { id: 15, name: 'Marker Pens Bold', price: 100, category: 'Pens', image_url: 'images/marker.png', badge: 'Sale' },
    { id: 16, name: 'Calligraphy Pen Set', price: 120, category: 'Pens', image_url: 'images/calligraphy.png', badge: 'Premium' },
    { id: 17, name: 'Multi-Color Pens', price: 20, category: 'Pens', image_url: 'images/multi.png', badge: 'Hot' },
    { id: 18, name: 'Executive Pen', price: 80, category: 'Pens', image_url: 'images/tip.png', badge: 'Premium' },
    { id: 19, name: 'Fine Tip Pens', price: 45, category: 'Pens', image_url: 'images/fine.png', badge: null },
    { id: 20, name: 'Ink Pen Refills', price: 50, category: 'Pens', image_url: 'images/ink.png', badge: 'New' },

    // Pencil - 10 items
    { id: 21, name: 'HB Pencil', price: 10, category: 'Pencil', image_url: 'images/pencil.png', badge: 'Hot' },
    { id: 22, name: 'Mechanical Pencil', price: 20, category: 'Pencil', image_url: 'images/mecha.png', badge: 'New' },
    { id: 23, name: 'Colored Pencils', price: 50, category: 'Pencil', image_url: 'images/color.png', badge: 'Sale' },
    { id: 24, name: 'Charcoal Pencils', price: 30, category: 'Pencil', image_url: 'images/lead.png', badge: null },
    { id: 25, name: 'Carpenter Pencils', price: 25, category: 'Pencil', image_url: 'images/carpenter.png', badge: null },
    { id: 26, name: 'Artist Pencil', price: 15, category: 'Pencil', image_url: 'images/pencil 2.png', badge: 'Premium' },
    { id: 27, name: 'Graphite Pencils', price: 20, category: 'Pencil', image_url: 'images/graphite.png', badge: 'Hot' },
    { id: 28, name: 'Watercolor Pencils', price: 30, category: 'Pencil', image_url: 'images/water.png', badge: 'Premium' },
    { id: 29, name: 'Drafting Pencils', price: 28, category: 'Pencil', image_url: 'images/lead.png', badge: 'New' },
    { id: 30, name: 'Pencil Sharpener', price: 50, category: 'Pencil', image_url: 'images/sharp.png', badge: null },

    // Maps - 10 items
    { id: 31, name: 'World Map Poster', price: 14.99, category: 'Maps', image_url: 'images/world.png', badge: 'Hot' },
    { id: 32, name: 'Country Map Set', price: 24.99, category: 'Maps', image_url: 'images/india.png', badge: 'New' },
    { id: 33, name: 'Vintage World Map', price: 32.99, category: 'Maps', image_url: 'images/vintage.png', badge: 'Premium' },
    { id: 34, name: 'Globe 3D Desktop', price: 45.99, category: 'Maps', image_url: 'images/globe.png', badge: 'Premium' },
    { id: 35, name: 'Atlas Book', price: 29.99, category: 'Maps', image_url: 'images/atlas.png', badge: null },
    { id: 36, name: 'Political World Map', price: 18.99, category: 'Maps', image_url: 'images/political.png', badge: 'Sale' },
    { id: 37, name: 'Ocean Floor Map', price: 22.99, category: 'Maps', image_url: 'images/ocean.png', badge: null },
    { id: 38, name: 'Solar System Poster', price: 16.99, category: 'Maps', image_url: 'images/solar.png', badge: 'Hot' },
    { id: 39, name: 'Historical Map', price: 34.99, category: 'Maps', image_url: 'images/history.png', badge: 'Premium' },
    { id: 40, name: 'City Street Map', price: 12.99, category: 'Maps', image_url: 'images/city.png', badge: 'New' },

    // Toys - 10 items
    { id: 51, name: 'Nintendo Switch', price: 299.99, category: 'Toys', image_url: 'images/nintendo.png', badge: 'Hot' },
    { id: 52, name: 'Board Game Classic', price: 24.99, category: 'Toys', image_url: 'images/chess.png', badge: 'New' },
    { id: 53, name: 'Puzzle 1000 Pieces', price: 18.99, category: 'Toys', image_url: 'images/puzzle.png', badge: null },
    { id: 54, name: 'Rubik Cube', price: 12.99, category: 'Toys', image_url: 'images/cube.png', badge: 'Sale' },
    { id: 55, name: 'Action Figures Set', price: 34.99, category: 'Toys', image_url: 'images/action.png', badge: 'Hot' },
    { id: 56, name: 'Building Blocks', price: 28.99, category: 'Toys', image_url: 'images/block.png', badge: 'Premium' },
    { id: 57, name: 'Remote Control Car', price: 45.99, category: 'Toys', image_url: 'images/car.png', badge: 'Premium' },
    { id: 58, name: 'Chess Board Deluxe', price: 39.99, category: 'Toys', image_url: 'images/chess.png', badge: 'Premium' },
    { id: 59, name: 'Card Game Pack', price: 15.99, category: 'Toys', image_url: 'images/uno.png', badge: 'New' },
    { id: 60, name: 'Fidget Spinner', price: 8.99, category: 'Toys', image_url: 'images/spinner.png', badge: null }
];

const trendingProducts = [
    { id: 1, name: 'Pencil', price: 20, image_url: 'images/pencil.png', badge: 'New' },
    { id: 2, name: 'Geometry box', price: 300, image_url: 'images/geo.png', badge: 'Hot' },
    { id: 3, name: 'Hero Pen', price: 200, image_url: 'images/pen.png', badge: 'Sale' },
    { id: 4, name: 'Scale', price: 50, image_url: 'images/rule.png', badge: 'New' },
    { id: 5, name: 'Notebook', price: 150, image_url: 'images/book.png', badge: 'Hot' },
    { id: 6, name: 'Eraser', price: 50, image_url: 'images/era.png', badge: 'New' },
    { id: 7, name: 'Glue', price: 75, image_url: 'images/glue.png', badge: 'Sale' },
    { id: 8, name: 'Nintendo', price: 499, image_url: 'images/nintendo.png', badge: 'Hot' },
];

let cart = [];
let currentView = 'trending';

// Initialize
function init() {
    renderProducts(trendingProducts);
    setupSearch();
}

// Render products
function renderProducts(products) {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map(product => {
        const isEmoji = !product.image_url.includes('/') && !product.image_url.includes('.');
        const imageElement = isEmoji
            ? `<span style="font-size: 4rem;">${product.image_url}</span>`
            : `<img src="${product.image_url}" alt="${product.name}" style="width:100%;height:100%;object-fit:contain;">`;

        return `
        <div class="product-card">
            <div class="product-image">
                ${imageElement}
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">⭐⭐⭐⭐⭐</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id}, this)">Add to Cart</button>
            </div>
        </div>
    `;
    }).join('');
}


// Show category products
function showCategory(category) {
    currentView = category;
    const categoryProducts = allProducts.filter(p => p.category === category);
    document.getElementById('productsSectionTitle').textContent = `${category} (${categoryProducts.length} items)`;
    renderProducts(categoryProducts);

    // Hide hero and categories
    document.getElementById('heroSection').classList.add('hidden');
    document.getElementById('categoriesSection').classList.add('hidden');

    // Scroll to products
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Go home
function goHome() {
    currentView = 'trending';
    document.getElementById('productsSectionTitle').textContent = 'Trending Products';
    renderProducts(trendingProducts);

    // Show hero and categories
    document.getElementById('heroSection').classList.remove('hidden');
    document.getElementById('categoriesSection').classList.remove('hidden');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Scroll to trending section
function scrollToTrending() {
    document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// Add to cart
function addToCart(productId) {
    // Find product in all products or trending
    let product = allProducts.find(p => p.id === productId);
    if (!product) {
        product = trendingProducts.find(p => p.id === productId);
    }

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();

    // Show quick feedback
    // Provide quick feedback on the clicked button (if provided)
    if (arguments.length > 1) {
        const btn = arguments[1];
        try {
            const originalText = btn.textContent;
            btn.textContent = 'Added! ✓';
            btn.style.background = '#10b981';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.background = '';
            }, 1000);
        } catch (e) {
            // ignore if element isn't available or update fails
        }
    }
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Add some items to get started!</p></div>';
    } else {
        cartItems.innerHTML = cart.map(item => {
            const isEmoji = !item.image_url.includes('/') && !item.image_url.includes('.');
            const imageElement = isEmoji
                ? `<span style="font-size: 2rem;">${item.image_url}</span>`
                : `<img src="${item.image_url}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: contain;">`;

            return `
                <div class="cart-item">
                    <div class="cart-item-image">${imageElement}</div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p style="color: var(--primary); font-weight: bold;">$${item.price.toFixed(2)}</p>
                        <div class="cart-item-details">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span style="padding: 0 0.5rem;">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                        </div>
                        <p style="margin-top: 0.5rem; color: var(--gray);">Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                </div>
            `;
        }).join('');
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}


// Toggle cart sidebar
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}

// Checkout
async function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // Ensure user is logged in and is a customer
    try {
        const token = localStorage.getItem('token');
        const meResp = await fetch('/api/me', {
            headers: token ? { 'Authorization': 'Bearer ' + token } : {}
        });
        const meJson = await meResp.json();
        const user = meJson.user;
        if (!user) {
            // prompt login
            openAuthModal('login');
            return;
        }
        if (user.role !== 'customer') {
            alert('Please login with a customer account to place orders.');
            return;
        }

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        const headers = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = 'Bearer ' + token;
        const resp = await fetch('/api/order', {
            method: 'POST',
            headers,
            body: JSON.stringify({ items: cart, total })
        });

        if (!resp.ok) {
            const err = await resp.json().catch(() => ({}));
            alert('Failed to place order: ' + (err.error || resp.statusText));
            return;
        }

        const result = await resp.json();
        alert(`Order placed! Order ID: ${result.order.id}\nTotal Items: ${totalItems}\nTotal Amount: ${total.toFixed(2)}`);
        cart = [];
        updateCart();
        toggleCart();
    } catch (e) {
        console.error(e);
        alert('An error occurred while placing the order.');
    }
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    // If the page doesn't include the search input or results container, skip wiring search to avoid errors
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();

        if (query.length === 0) {
            searchResults.classList.remove('active');
            return;
        }

        // Search in all products and trending
        const allSearchableProducts = [...allProducts, ...trendingProducts];
        const results = allSearchableProducts.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.category?.toLowerCase().includes(query)
        );

        if (results.length > 0) {
            searchResults.innerHTML = results.slice(0, 8).map(product => `
                <div class="search-result-item" onclick="selectSearchResult(${product.id}, '${query}')">
                    <span class="search-result-emoji">${product.image_url}</span>
                    <div>
                        <div><strong>${product.name}</strong></div>
                        <div style="color: var(--gray); font-size: 0.9rem;">${product.category || 'Trending'} - ${product.price.toFixed(2)}</div>
                    </div>
                </div>
            `).join('');
            searchResults.classList.add('active');
        } else {
            searchResults.innerHTML = '<div class="search-result-item" style="pointer-events: none;">No results found</div>';
            searchResults.classList.add('active');
        }
    });

    // Close search results when clicking outside (guard element existence)
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (searchInput && searchResults) {
            if (!searchInput.contains(target) && !searchResults.contains(target)) {
                searchResults.classList.remove('active');
            }
        }
    });
}

// Select search result
function selectSearchResult(productId, query) {
    document.getElementById('searchResults').classList.remove('active');
    document.getElementById('searchInput').value = '';

    // Find the product
    let product = allProducts.find(p => p.id === productId);
    let isTrending = false;

    if (!product) {
        product = trendingProducts.find(p => p.id === productId);
        isTrending = true;
    }

    if (!product) return;

    // If product has category, show that category
    if (product.category) {
        showCategory(product.category);
    } else if (isTrending) {
        // Show trending section
        goHome();
        setTimeout(() => {
            scrollToTrending();
        }, 100);
    }

    // Scroll to the specific product after a short delay
    setTimeout(() => {
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            if (card.textContent.includes(product.name)) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.style.animation = 'pulse 1s ease-in-out 2';
            }
        });
    }, 500);
}

// Initialize on page load
init();
