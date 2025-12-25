document.addEventListener('DOMContentLoaded', () => {
    // --- ПЕРЕМЕННЫЕ ---
    const cursor = document.getElementById('cursor');
    const intro = document.getElementById('intro-screen');
    const enterBtn = document.getElementById('enter-btn');
    const links = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartCount = document.getElementById('cartCount');
    const cartItemsList = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const cartToggle = document.getElementById('cartToggle');
    const closeCart = document.getElementById('closeCart');
    
    let cart = [];

    // --- БАЗА ДАННЫХ ТОВАРОВ (ТВОИ ФОТО И ДАННЫЕ) ---
    const productData = {
        'col1': [
            { name: 'FASCIO COMBATTIMENTO', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/030-583-A_780x.png?v=1764899016' },
            { name: 'MOCKNECK', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-911-A_780x.png?v=1765996408' },
            { name: 'EFFIGY DOG COLLAR', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0594-A_780x.png?v=1764910519' },
            { name: 'LES CRIMES', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/020-503-A_780x.png?v=1765997422' },
            { name: 'SOSO T-SHIRT', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-907-A_780x.png?v=1765996042' },
            { name: 'UN SECRET T-SHIRT', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-909-A_780x.png?v=1765996320' },
            { name: 'SOVIET COMPACT', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0588-A_780x.png?v=1764910668' },
            { name: 'FLOWERS OF ANGER T-SHIRT', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-908-A_780x.png?v=1765996169' },
            { name: 'XXL SMOKING DINOSAUR', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0571-A_780x.png?v=1764911310' },
            { name: 'EDDIE LOVES ME LS T-SHIRT', price: 150, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/01-0975-A_780x.png?v=1764913007' }
        ],
        'col2': [
            { name: 'MADAME STALINE 6-PANEL', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-519-A_780x.png?v=1764916558' },
            { name: 'I STILL HAVE HOPE ASSEMBLAGE', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/020-506-A_bc20f3e7-16f7-4a01-89ec-c9503e43754f_780x.png?v=1764897483' },
            { name: 'MUSKETEER GLOVE', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-503-A_780x.png?v=1764913492' },
            { name: 'LITTLE MATCH BALLET', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-569-A_780x.png?v=1761286087' },
            { name: 'POCKET WATCH DOCTOR BAG', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-462-A_780x.png?v=1764913182' },
            { name: 'ROMAN BROOCH FRAME', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-495-A_780x.png?v=1764913282' },
            { name: 'DIVINE IMAGE NECKLACE', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-279-A_780x.png?v=1764913426' },
            { name: 'MOHAIR RAT SWEATER', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/080-268-B-A_780x.png?v=1764910422' },
            { name: 'NIETZSCHE T-SHIRT9', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-870-A_780x.png?v=1763664378' },
            { name: 'ERD CLASSIC LOGO HOODIE', price: 200, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/020-501-A_780x.png?v=1763666240' }
        ],
        'col3': [
            { name: 'CLASSIC LOGO DISTRESSED', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-898-A_003ba6ee-c644-4854-8005-c2aa196f23c8_780x.png?v=1762498130' },
            { name: 'MICRO BUCKLE SKINNY BELT', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-483-A_780x.png?v=1762478298' },
            { name: 'ARTISTS GRAVE ANTIQUE', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/080-260-A_780x.png?v=1763668791' },
            { name: 'CLASSIC LOGO T-SHIRT', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-903-A_500x.png?v=1763668469' },
            { name: 'CALCULATE YOUR BIRTHRIGHT', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-892-A_780x.png?v=1763665463' },
            { name: 'VESTIAIRE POUR DAMES', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-884-A_780x.png?v=1763665357' },
            { name: 'TEENAGE SNUFF', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-871-A_780x.png?v=1762474342' },
            { name: 'ERD CLASSIC LOGO RINGER T-SHIRT', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-904-A_780x.png?v=1762498367' },
            { name: 'ROMAN OVERSIZED', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-893-A_2e48448d-454c-40b6-abe4-141bd787f582_780x.png?v=1762474688' },
            { name: 'FLOWERS OF ANGER', price: 250, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/010-890-A_780x.png?v=1762474463' }
        ],
        'col4': [
            { name: 'DORA SHIRT', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-554-A_780x.png?v=1757082349' },
            { name: 'KATHOLISCHES TOOTHBRUSH HOODIE', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-572-A_780x.png?v=1757082745' },
            { name: 'SAFETY PIN EARRING', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-194-A_780x.jpg?v=1729230508' },
            { name: 'DOUBLE BELT MINI DRESS', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-543-A_780x.png?v=1761263527' },
            { name: 'LEATHER SIDE BUCKLE', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-573-A_780x.png?v=1757082781' },
            { name: 'LEATHER SIDE BUCKLE', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-574-A_780x.png?v=1757082810' },
            { name: 'RAT POLO', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-560-A_780x.png?v=1761265923' },
            { name: 'WITH A HAMMER T-SHIRT', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-564-A_780x.png?v=1757082594' },
            { name: 'COLLARED CROPPED CARDIGAN', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-557-A_780x.png?v=1757082507' },
            { name: 'TAKE MOMMY OUT T-SHIRT', price: 300, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/120-565-A_780x.png?v=1757082636' }
        ],
        'col5': [
            { name: 'SCARF AVEC CROIX DE FER', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-456-A_780x.png?v=1744352604' },
            { name: 'ROSE & CHAIN BRACELET', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-214-A_780x.jpg?v=1729230600' },
            { name: 'X RING', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-237-1_780x.png?v=1708546143' },
            { name: 'DOG BROOCH PIN', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/10-0571-A_780x.png?v=1764911310' },
            { name: 'CHOPSTICKS', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-246-1_780x.jpg?v=1728680786' },
            { name: 'ROSE EARRING', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-198-A_780x.jpg?v=1729230530' },
            { name: 'SPOON KEYCHAIN', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-445-A_780x.jpg?v=1740718902' },
            { name: 'PENCIL SHARPENER', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/100-460-A_780x.png?v=1732759737' },
            { name: 'Safety Pin Necklace', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/SafetyPinNecklaceFront_780x.png?v=1687545899' },
            { name: 'NEW CROSS ASHTRAY', price: 350, img: 'https://cdn.shopify.com/s/files/1/0729/7482/7794/files/140-245-1_780x.jpg?v=1728680818' }
        ]
    };

    // --- ИНИЦИАЛИЗАЦИЯ ---
    function initProducts() {
        Object.keys(productData).forEach(colId => {
            const grid = document.getElementById(`grid-${colId}`);
            if (!grid) return;
            grid.innerHTML = ''; 
            
            productData[colId].forEach(item => {
                const card = document.createElement('div');
                card.className = 'product-card';
                const imageBg = item.img ? `style="background-image: url('${item.img}'); background-size: cover; background-position: center;"` : '';
                
                card.innerHTML = `
                    <div class="product-image" ${imageBg}></div>
                    <div class="product-info">
                        <span class="product-name">${item.name}</span>
                        <span class="product-price">// ${item.price}$</span>
                    </div>
                    <button class="add-to-cart-btn" data-name="${item.name}" data-price="${item.price}">[ В ХРАНИЛИЩЕ ]</button>
                `;
                grid.appendChild(card);
            });
        });
    }
    initProducts();

    // --- СИСТЕМНАЯ ЛОГИКА ---
    if (enterBtn) enterBtn.onclick = () => intro.classList.add('fade-out');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    links.forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            pages.forEach(p => {
                p.classList.remove('active');
                if (p.id === link.dataset.target) p.classList.add('active');
            });
        };
    });

    function updateCartUI() {
        cartCount.innerText = cart.length;
        cartItemsList.innerHTML = '';
        let total = 0;
        cart.forEach((item, index) => {
            total += parseInt(item.price);
            cartItemsList.innerHTML += `
                <div style="display:flex; justify-content:space-between; margin-bottom:20px; font-size:11px; border-bottom: 1px solid #111; padding-bottom: 10px;">
                    <span>${item.name}</span>
                    <span>${item.price}$ <span onclick="removeFromCart(${index})" style="color:#ff0000; margin-left:15px; cursor:pointer;">[ УДАЛИТЬ ]</span></span>
                </div>`;
        });
        cartTotal.innerText = total;
    }

    // --- ГЛОБАЛЬНЫЙ ОБРАБОТЧИК КЛИКОВ (ВСЕ КНОПКИ ТУТ) ---
    document.addEventListener('click', (e) => {
        const path = e.composedPath();

        // 1. ОПЛАТА (ТЕЛЕГРАМ) - САМАЯ ВАЖНАЯ КНОПКА
        if (e.target.closest('.checkout-btn')) { 
            e.preventDefault();
            e.stopPropagation();

            if (cart.length === 0) {
                alert("ВАШЕ ХРАНИЛИЩЕ ПУСТО");
                return;
            }

            const tgUser = "xx999999xxxx"; // ТВОЙ ЮЗЕРНЕЙМ
            window.open(`https://t.me/${tgUser}`, '_blank');
            
            if (cartOverlay) cartOverlay.classList.remove('active');
            return;
        }

        // 2. ДОБАВЛЕНИЕ В КОРЗИНУ
        if (e.target.classList.contains('add-to-cart-btn')) {
            if (e.target.innerText === "[ ДОБАВЛЕНО ]") return;
            cart.push({name: e.target.dataset.name, price: e.target.dataset.price});
            updateCartUI();
            e.target.innerText = "[ ДОБАВЛЕНО ]";
            e.target.style.opacity = "0.4";
            return;
        }

        // 3. ОТКРЫТИЕ КОРЗИНЫ
        if (cartToggle && path.includes(cartToggle)) {
            e.stopPropagation();
            cartOverlay.classList.add('active');
            return;
        }

        // 4. ЗАКРЫТИЕ КОРЗИНЫ
        if (cartOverlay.classList.contains('active')) {
            const isClickInside = path.includes(document.querySelector('.cart-content'));
            if (e.target === closeCart || !isClickInside) {
                cartOverlay.classList.remove('active');
            }
        }
    });

    // Функция удаления (глобальная область)
    window.removeFromCart = (index) => {
        const name = cart[index].name;
        cart.splice(index, 1);
        updateCartUI();
        document.querySelectorAll('.add-to-cart-btn').forEach(b => {
            if (b.dataset.name === name) { 
                b.innerText = "[ В ХРАНИЛИЩЕ ]"; 
                b.style.opacity = "1"; 
            }
        });
    };
});