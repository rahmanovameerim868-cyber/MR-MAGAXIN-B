  const products = [
            { id: 1, category: 'jackets', name: 'Кара жүндөн жасалган жакет', price: 3400, img: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80' },
            { id: 2, category: 't-shirts', name: 'Oversize пахта футболкасы', price: 650, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80' },
            { id: 3, category: 'trousers', name: 'Классикалык чинос шымы', price: 1200, img: 'https://images.unsplash.com/photo-1624371414361-e6e0efc89534?auto=format&fit=crop&w=600&q=80' },
            { id: 4, category: 'shoes', name: 'Булгаары лоферлер', price: 1100, img: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80' },
            { id: 5, category: 'accessories', name: 'Булгаары кур CD Diamond', price: 550, img: 'https://images.unsplash.com/photo-1624222247344-550fb60500d6?auto=format&fit=crop&w=600&q=80' },
            { id: 6, category: 'jackets', name: 'Техникалык габардин тренчи', price: 4200, img: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=600&q=80' },
            { id: 7, category: 't-shirts', name: 'Шифон трикотаж поло', price: 890, img: 'https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?auto=format&fit=crop&w=600&q=80' },
            { id: 8, category: 'trousers', name: 'Slim-fit жүндөн шым', price: 1450, img: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80' },
            { id: 9, category: 'shoes', name: 'B23 High-top кедылары', price: 1050, img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80' },
            { id: 10, category: 'accessories', name: 'Aviator күндөн коргоочу көз айнеги', price: 480, img: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80' },
            { id: 11, category: 'jackets', name: 'Козунун терисинен бомбер', price: 5100, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80' },
            { id: 12, category: 't-shirts', name: 'Логотип менен худи', price: 950, img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80' },
            { id: 13, category: 'trousers', name: 'Selvedge Деним джинсы', price: 820, img: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&q=80' },
            { id: 14, category: 'shoes', name: 'Булгаары Дерби бут кийими', price: 1300, img: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=600&q=80' },
            { id: 15, category: 'accessories', name: 'Chronograph кара сааты', price: 6800, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80' },
            { id: 16, category: 'jackets', name: 'Атлас лацкандары менен пиджак', price: 3800, img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80' },
            { id: 17, category: 't-shirts', name: 'Люкс пахта футболкасы', price: 450, img: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=600&q=80' },
            { id: 18, category: 'trousers', name: 'Жибек карго шымдары', price: 1600, img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=600&q=80' },
            { id: 19, category: 'shoes', name: 'Замша Челси өтүгү', price: 1250, img: 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=format&fit=crop&w=600&q=80' },
            { id: 20, category: 'accessories', name: 'Булгаары портфель', price: 2900, img: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?auto=format&fit=crop&w=600&q=80' },
            { id: 21, category: 'jackets', name: 'Кашемир пальтосу', price: 7200, img: 'https://images.unsplash.com/photo-1539533377285-a9214197461c?auto=format&fit=crop&w=600&q=80' },
            { id: 22, category: 't-shirts', name: 'Сызыктуу лонгслив', price: 580, img: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=600&q=80' },
            { id: 23, category: 'trousers', name: 'Зыгырдан бермуды', price: 750, img: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80' },
            { id: 24, category: 'shoes', name: 'Монограммалуу слипондор', price: 920, img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80' },
            { id: 25, category: 'accessories', name: 'Жибек галстук', price: 240, img: 'https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?auto=format&fit=crop&w=600&q=80' },
            { id: 26, category: 'jackets', name: 'Мех менен деним курткасы', price: 2600, img: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=600&q=80' },
            { id: 27, category: 't-shirts', name: 'Тонкий хлопок майкасы', price: 320, img: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=600&q=80' },
            { id: 28, category: 'trousers', name: 'Спорттук люкс шым', price: 1100, img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80' },
            { id: 29, category: 'shoes', name: 'Массивдүү ботинкалар', price: 1400, img: 'https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=600&q=80' },
            { id: 30, category: 'accessories', name: 'Орнаменттүү шарф', price: 420, img: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80' }
        ];

        let cart = [];
        const container = document.getElementById('products-container');

        function render(items) {
            container.innerHTML = '';
            items.forEach(p => {
                const el = document.createElement('div');
                el.className = 'product-card';
                el.innerHTML = `
                    <div class="product-image-container">
                        <img src="${p.img}" class="product-image" loading="lazy">
                        <div class="product-overlay">
                            <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Корзинага кошуу</button>
                        </div>
                    </div>
                    <div class="product-info">
                        <p class="product-category">${p.category}</p>
                        <h3>${p.name}</h3>
                        <p>${p.price} €</p>
                    </div>
                `;
                container.appendChild(el);
            });
            observe();
        }

        function observe() {
            const obs = new IntersectionObserver(entries => {
                entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
            }, {threshold: 0.1});
            document.querySelectorAll('.product-card').forEach(c => obs.observe(c));
        }

        window.addToCart = id => {
            cart.push(products.find(p => p.id === id));
            updateUI();
            document.getElementById('cart-modal').classList.add('active');
        };

        window.removeFromCart = i => {
            cart.splice(i, 1);
            updateUI();
        };

        function updateUI() {
            const list = document.getElementById('cart-items');
            list.innerHTML = '';
            let total = 0;
            cart.forEach((item, i) => {
                total += item.price;
                list.innerHTML += `
                    <div class="cart-item">
                        <img src="${item.img}">
                        <div>
                            <h4 style="font-size:0.8rem">${item.name}</h4>
                            <p style="color:var(--accent-gold)">${item.price} €</p>
                            <span class="remove-item" onclick="removeFromCart(${i})">Өчүрүү</span>
                        </div>
                    </div>`;
            });
            document.getElementById('cart-total-price').innerText = total + ' €';
            document.getElementById('cart-count').innerText = cart.length;
        }

        document.getElementById('cart-btn').onclick = () => document.getElementById('cart-modal').classList.add('active');
        document.getElementById('close-cart').onclick = () => document.getElementById('cart-modal').classList.remove('active');

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.onclick = () => {
                document.querySelector('.filter-btn.active').classList.remove('active');
                btn.classList.add('active');
                const cat = btn.dataset.category;
                render(cat === 'all' ? products : products.filter(p => p.category === cat));
            }
        });

        window.addEventListener('scroll', () => {
            document.getElementById('main-header').classList.toggle('scrolled', window.scrollY > 50);
        });

        render(products);