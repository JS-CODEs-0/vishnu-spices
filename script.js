/* ============================================
   VISHNU SPICES — Premium Interactions + Cart
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // --- Preloader ---
    const preloader = document.getElementById('preloader');

    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1200);
    });

    // Fallback: hide preloader after 3s regardless
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // --- Sticky Navbar with Scroll Effect ---
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    const handleScroll = () => {
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const navbarLinks = document.getElementById('navbar-links');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navbarLinks.classList.toggle('active');
        document.body.style.overflow = navbarLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    navbarLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navbarLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-left, .fade-in-right, .scale-in'
    );

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));

    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Parallax-like Effect on Hero ---
    const heroSection = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');

    window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
            const scrollPercent = window.scrollY / window.innerHeight;
            const translateY = scrollPercent * 40;
            const opacity = 1 - (scrollPercent * 0.6);

            if (heroContent) {
                heroContent.style.transform = `translateY(${translateY}px)`;
                heroContent.style.opacity = opacity;
            }
            if (heroVisual) {
                heroVisual.style.transform = `translateY(${translateY * 0.6}px)`;
                heroVisual.style.opacity = opacity;
            }
        }
    }, { passive: true });

    // --- Spice Card Tilt Effect (Subtle) ---
    const spiceCards = document.querySelectorAll('.spice-card');

    spiceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -3;
            const rotateY = ((x - centerX) / centerX) * 3;

            card.style.transform = `translateY(-8px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) perspective(1000px) rotateX(0) rotateY(0)';
        });
    });

    // --- Active Nav Link Highlight on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-links a:not(.navbar-cta)');

    const highlightNavOnScroll = () => {
        const scrollY = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

    // --- Gentle Hover Glow on Feature Cards ---
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03))`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.background = 'rgba(255, 255, 255, 0.04)';
        });
    });

    // --- Year in Footer ---
    const yearElements = document.querySelectorAll('[data-year]');
    yearElements.forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // ============================================
    //   SHOPPING CART SYSTEM
    // ============================================

    // Cart state (persisted to localStorage)
    let cart = JSON.parse(localStorage.getItem('vishnuCart') || '[]');

    // DOM references
    const cartToggle = document.getElementById('cart-toggle');
    const cartCountEl = document.getElementById('cart-count');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartDrawerClose = document.getElementById('cart-drawer-close');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartEmptyEl = document.getElementById('cart-empty');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartShipping = document.getElementById('cart-shipping');
    const cartTotal = document.getElementById('cart-total');
    const cartFooter = document.getElementById('cart-drawer-footer');
    const cartCheckoutBtn = document.getElementById('cart-checkout-btn');

    // Checkout DOM references
    const checkoutOverlay = document.getElementById('checkout-overlay');
    const checkoutModal = document.getElementById('checkout-modal');
    const checkoutClose = document.getElementById('checkout-close');
    const checkoutForm = document.getElementById('checkout-form');
    const checkoutStep1 = document.getElementById('checkout-step-1');
    const checkoutStep2 = document.getElementById('checkout-step-2');
    const checkoutStep3 = document.getElementById('checkout-step-3');
    const checkoutBackBtn = document.getElementById('checkout-back-btn');
    const checkoutPlaceBtn = document.getElementById('checkout-place-btn');
    const checkoutDoneBtn = document.getElementById('checkout-done-btn');
    const checkoutOrderSummary = document.getElementById('checkout-order-summary');
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutShippingCost = document.getElementById('checkout-shipping-cost');
    const checkoutTotal = document.getElementById('checkout-total');
    const successOrderId = document.getElementById('success-order-id');
    const toastContainer = document.getElementById('toast-container');

    // === Utility Functions ===

    function formatPrice(amount) {
        return '₹' + amount.toLocaleString('en-IN');
    }

    function showToast(message, icon = '✨') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => toast.remove(), 300);
        }, 2500);
    }

    function saveCart() {
        localStorage.setItem('vishnuCart', JSON.stringify(cart));
    }

    function getCartTotal() {
        return cart.reduce((total, item) => total + (item.price * item.qty), 0);
    }

    function getCartCount() {
        return cart.reduce((count, item) => count + item.qty, 0);
    }

    // === Cart Badge Update ===

    function updateCartBadge() {
        const count = getCartCount();
        cartCountEl.textContent = count;

        if (count > 0) {
            cartCountEl.classList.add('visible');
            // Trigger bump animation
            cartCountEl.classList.remove('bump');
            void cartCountEl.offsetWidth; // force reflow
            cartCountEl.classList.add('bump');
        } else {
            cartCountEl.classList.remove('visible');
        }
    }

    // === Sync Qty on Spice Cards ===

    function syncCardQuantities() {
        spiceCards.forEach(card => {
            const id = card.dataset.id;
            if (!id) return;
            const qtyDisplay = card.querySelector('.qty-value');
            const cartItem = cart.find(item => item.id === id);
            const qty = cartItem ? cartItem.qty : 0;
            qtyDisplay.textContent = qty;

            // Update add button state
            const addBtn = card.querySelector('.add-to-cart-btn');
            if (qty > 0) {
                addBtn.classList.add('added');
            } else {
                addBtn.classList.remove('added');
            }
        });
    }

    // === Render Cart Drawer ===

    function renderCart() {
        updateCartBadge();
        syncCardQuantities();

        if (cart.length === 0) {
            cartEmptyEl.style.display = 'flex';
            cartItemsContainer.innerHTML = '';
            cartFooter.style.display = 'none';
            return;
        }

        cartEmptyEl.style.display = 'none';
        cartFooter.style.display = 'block';

        const subtotal = getCartTotal();
        const shipping = subtotal >= 500 ? 0 : 49;
        const total = subtotal + shipping;

        cartSubtotal.textContent = formatPrice(subtotal);
        cartShipping.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
        cartTotal.textContent = formatPrice(total);

        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-cart-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-weight">${item.weight}</span>
                    <div class="cart-item-qty">
                        <button data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                        <span>${item.qty}</span>
                        <button data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
                    </div>
                </div>
                <div class="cart-item-right">
                    <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
                    <button class="cart-item-remove" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name}">✕</button>
                </div>
            </div>
        `).join('');

        // Attach event listeners for cart item actions
        cartItemsContainer.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                const id = btn.dataset.id;

                if (action === 'increase') {
                    updateCartItemQty(id, 1);
                } else if (action === 'decrease') {
                    updateCartItemQty(id, -1);
                } else if (action === 'remove') {
                    removeFromCart(id);
                }
            });
        });
    }

    // === Cart Actions ===

    function addToCart(productData, qty = 1) {
        const existing = cart.find(item => item.id === productData.id);

        if (existing) {
            existing.qty += qty;
            if (existing.qty < 1) existing.qty = 1;
        } else {
            cart.push({
                id: productData.id,
                name: productData.name,
                price: parseInt(productData.price),
                image: productData.image,
                weight: productData.weight,
                qty: qty
            });
        }

        saveCart();
        renderCart();
        showToast(`${productData.name} added to cart`, '🛒');
    }

    function updateCartItemQty(id, delta) {
        const item = cart.find(item => item.id === id);
        if (!item) return;

        item.qty += delta;

        if (item.qty <= 0) {
            removeFromCart(id);
            return;
        }

        saveCart();
        renderCart();
    }

    function removeFromCart(id) {
        const item = cart.find(item => item.id === id);
        const name = item ? item.name : 'Item';
        cart = cart.filter(item => item.id !== id);
        saveCart();
        renderCart();
        showToast(`${name} removed from cart`, '🗑️');
    }

    function clearCart() {
        cart = [];
        saveCart();
        renderCart();
    }

    // === Cart Drawer Open/Close ===

    function openCartDrawer() {
        cartOverlay.classList.add('active');
        cartDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCartDrawer() {
        cartOverlay.classList.remove('active');
        cartDrawer.classList.remove('active');
        document.body.style.overflow = '';
    }

    cartToggle.addEventListener('click', openCartDrawer);
    cartDrawerClose.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartDrawer();
            closeCheckout();
        }
    });

    // === Quantity Controls on Spice Cards ===

    spiceCards.forEach(card => {
        const id = card.dataset.id;
        if (!id) return;

        const plusBtn = card.querySelector('.qty-plus');
        const minusBtn = card.querySelector('.qty-minus');
        const addBtn = card.querySelector('.add-to-cart-btn');
        const qtyDisplay = card.querySelector('.qty-value');

        // Plus button
        plusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let currentQty = parseInt(qtyDisplay.textContent);
            currentQty++;
            qtyDisplay.textContent = currentQty;
        });

        // Minus button
        minusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let currentQty = parseInt(qtyDisplay.textContent);
            if (currentQty > 0) {
                currentQty--;
                qtyDisplay.textContent = currentQty;
            }
        });

        // Add to cart button
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            let qty = parseInt(qtyDisplay.textContent);
            if (qty === 0) qty = 1;

            const productData = {
                id: card.dataset.id,
                name: card.dataset.name,
                price: card.dataset.price,
                image: card.dataset.image,
                weight: card.dataset.weight
            };

            // Check if already in cart
            const existingItem = cart.find(item => item.id === productData.id);
            if (existingItem) {
                existingItem.qty = qty;
                saveCart();
                renderCart();
                showToast(`${productData.name} updated in cart`, '🛒');
            } else {
                addToCart(productData, qty);
            }

            // Visual feedback
            addBtn.classList.add('added');
            addBtn.style.animation = 'addedPulse 600ms ease';
            setTimeout(() => {
                addBtn.style.animation = '';
            }, 600);

            // Reset qty display after adding
            qtyDisplay.textContent = qty;
        });
    });

    // === Checkout Flow ===

    function openCheckout() {
        closeCartDrawer();
        setTimeout(() => {
            // Build order summary
            renderCheckoutSummary();

            // Show step 1
            checkoutStep1.classList.remove('hidden');
            checkoutStep2.classList.add('hidden');
            checkoutStep3.classList.add('hidden');

            checkoutOverlay.classList.add('active');
            checkoutModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 350);
    }

    function closeCheckout() {
        checkoutOverlay.classList.remove('active');
        checkoutModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function renderCheckoutSummary() {
        const subtotal = getCartTotal();
        const shipping = subtotal >= 500 ? 0 : 49;
        const total = subtotal + shipping;

        checkoutSubtotal.textContent = formatPrice(subtotal);
        checkoutShippingCost.textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
        checkoutTotal.textContent = formatPrice(total);

        checkoutOrderSummary.innerHTML = cart.map(item => `
            <div class="checkout-order-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="checkout-order-item-info">
                    <h4>${item.name}</h4>
                    <p>Qty: ${item.qty} × ${formatPrice(item.price)}</p>
                </div>
                <span class="checkout-order-item-price">${formatPrice(item.price * item.qty)}</span>
            </div>
        `).join('');
    }

    // Cart checkout button
    cartCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;
        openCheckout();
    });

    // Checkout form submit => go to step 2
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderCheckoutSummary();
        checkoutStep1.classList.add('hidden');
        checkoutStep2.classList.remove('hidden');
    });

    // Back button in step 2
    checkoutBackBtn.addEventListener('click', () => {
        checkoutStep2.classList.add('hidden');
        checkoutStep1.classList.remove('hidden');
    });

    // Place order via WhatsApp
    checkoutPlaceBtn.addEventListener('click', () => {
        // Generate order ID
        const orderId = 'VS-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();
        successOrderId.textContent = `Order ID: ${orderId}`;

        // Collect shipping details from form
        const name = document.getElementById('checkout-name').value.trim();
        const phone = document.getElementById('checkout-phone').value.trim();
        const email = document.getElementById('checkout-email').value.trim();
        const address = document.getElementById('checkout-address').value.trim();
        const city = document.getElementById('checkout-city').value.trim();
        const pincode = document.getElementById('checkout-pincode').value.trim();

        // Calculate totals
        const subtotal = getCartTotal();
        const shipping = subtotal >= 500 ? 0 : 49;
        const total = subtotal + shipping;

        // Build WhatsApp message
        let msg = `🪔 *VISHNU SPICES — New Order*\n`;
        msg += `━━━━━━━━━━━━━━━━━━━━\n`;
        msg += `📋 *Order ID:* ${orderId}\n`;
        msg += `📅 *Date:* ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}\n\n`;

        msg += `🛒 *ORDER ITEMS:*\n`;
        cart.forEach((item, i) => {
            msg += `${i + 1}. ${item.name} (${item.weight})\n`;
            msg += `   Qty: ${item.qty} × ${formatPrice(item.price)} = *${formatPrice(item.price * item.qty)}*\n`;
        });

        msg += `\n💰 *ORDER TOTAL:*\n`;
        msg += `   Subtotal: ${formatPrice(subtotal)}\n`;
        msg += `   Shipping: ${shipping === 0 ? 'FREE ✨' : formatPrice(shipping)}\n`;
        msg += `   *Total: ${formatPrice(total)}*\n\n`;

        msg += `📦 *SHIPPING DETAILS:*\n`;
        msg += `   👤 ${name}\n`;
        msg += `   📞 ${phone}\n`;
        msg += `   ✉️ ${email}\n`;
        msg += `   📍 ${address}\n`;
        msg += `   🏙️ ${city} - ${pincode}\n\n`;

        msg += `━━━━━━━━━━━━━━━━━━━━\n`;
        msg += `🙏 _Thank you for choosing Vishnu Spices!_`;

        // Open WhatsApp with pre-filled message
        const whatsappURL = `https://wa.me/917339807642?text=${encodeURIComponent(msg)}`;
        window.open(whatsappURL, '_blank');

        // Show success screen
        checkoutStep2.classList.add('hidden');
        checkoutStep3.classList.remove('hidden');

        // Clear cart
        clearCart();

        showToast('Order sent to WhatsApp! 🎉', '🪔');
    });

    // Done button
    checkoutDoneBtn.addEventListener('click', () => {
        closeCheckout();
        // Reset form
        checkoutForm.reset();
    });

    // Close checkout
    checkoutClose.addEventListener('click', closeCheckout);
    checkoutOverlay.addEventListener('click', closeCheckout);

    // === Initialize ===
    renderCart();
});
