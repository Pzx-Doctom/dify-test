// ==================== 口腔耗材商城 - 数据与逻辑 ====================

// 产品分类数据
const categories = [
    { id: 'restoration', name: '修复材料', icon: '🦷', count: 1280, color: '#0ea5e9' },
    { id: 'orthodontics', name: '正畸耗材', icon: '😁', count: 860, color: '#06b6d4' },
    { id: 'implant', name: '种植耗材', icon: '🔩', count: 640, color: '#8b5cf6' },
    { id: 'consumable', name: '一次性耗材', icon: '🧤', count: 2100, color: '#10b981' },
    { id: 'equipment', name: '设备器械', icon: '⚙️', count: 450, color: '#f59e0b' },
    { id: 'disinfection', name: '消毒感控', icon: '🧴', count: 380, color: '#ef4444' },
];

// 产品数据
const products = [
    // 修复材料
    { id: 1, name: '3M Filtek Z350XT 光固化复合树脂', category: 'restoration', categoryName: '修复材料', icon: '💎', price: 285, unit: '支', desc: '纳米填料复合树脂，优异的抛光性能和耐磨性，适用于前后牙直接修复', specs: ['纳米填料技术', '36种颜色可选', '高抛光保持性', '低聚合收缩'], badge: '热销' },
    { id: 2, name: '登士柏 SDR 大块充填树脂', category: 'restoration', categoryName: '修复材料', icon: '🧪', price: 420, unit: '支', desc: '独特的自流平技术，4mm大块充填，减少操作时间，降低气泡风险', specs: ['4mm大块充填', '自流平技术', '低聚合应力', 'X线阻射'], badge: '推荐' },
    { id: 3, name: 'GC Fuji IX GP 玻璃离子水门汀', category: 'restoration', categoryName: '修复材料', icon: '🪨', price: 185, unit: '盒', desc: '高强度玻璃离子，化学固化，氟离子释放，适用于后牙充填和垫底', specs: ['化学固化', '氟离子释放', '高强度', '操作简便'] },
    { id: 4, name: '义获嘉 Tetric N-Ceram 纳米树脂', category: 'restoration', categoryName: '修复材料', icon: '✨', price: 320, unit: '支', desc: '纳米优化陶瓷填料，出色的美学效果，适用于高美学需求的前牙修复', specs: ['纳米陶瓷填料', '天然荧光效果', '优异美学表现', '低收缩应力'] },
    { id: 5, name: '松风 Beautifil II 树脂', category: 'restoration', categoryName: '修复材料', icon: '⭐', price: 245, unit: '支', desc: '含PRG填料生物活性树脂，释放多种离子，抗菌防龋，美学修复佳选', specs: ['PRG生物活性填料', '多离子释放', '抗菌防龋', '美观持久'] },
    // 正畸耗材
    { id: 6, name: '3M Unitek 金属自锁托槽', category: 'orthodontics', categoryName: '正畸耗材', icon: '🔧', price: 1580, unit: '套', desc: '金属自锁托槽系统，低摩擦力，精准控制，缩短治疗周期', specs: ['自锁设计', '低摩擦力', '精准转矩控制', '舒适体验'], badge: '新到' },
    { id: 7, name: '奥姆科 Damon Clear 陶瓷自锁托槽', category: 'orthodontics', categoryName: '正畸耗材', icon: '💠', price: 2680, unit: '套', desc: '透明陶瓷自锁托槽，美观隐形，舒适高效，成人正畸首选', specs: ['透明陶瓷', '自锁技术', '美观隐形', '成人适用'] },
    { id: 8, name: '正畸弓丝套装（镍钛+不锈钢）', category: 'orthodontics', categoryName: '正畸耗材', icon: '〰️', price: 380, unit: '盒', desc: '包含多种规格镍钛圆丝、方丝及不锈钢丝，满足全疗程弓丝需求', specs: ['多种规格', '镍钛+不锈钢', '预成型', '独立包装'] },
    { id: 9, name: '正畸弹力圈套装', category: 'orthodontics', categoryName: '正畸耗材', icon: '⭕', price: 120, unit: '盒', desc: '医用级硅胶弹力圈，多种力度规格，颜色丰富，适合临床多种需求', specs: ['医用硅胶', '多力度可选', '颜色丰富', '生物相容性佳'] },
    // 种植耗材
    { id: 10, name: 'Straumann BLT 种植体系统', category: 'implant', categoryName: '种植耗材', icon: '🔩', price: 4800, unit: '颗', desc: '瑞士原装进口，Roxolid材质，亲水SLA表面处理，骨结合速度更快', specs: ['Roxolid材质', 'SLAactive表面', '骨结合快', '原装进口'], badge: '进口' },
    { id: 11, name: '奥齿泰 TSIII 种植体', category: 'implant', categoryName: '种植耗材', icon: '🦴', price: 2800, unit: '颗', desc: '韩国进口种植体，SA表面处理，设计优良，性价比高，适用范围广', specs: ['SA表面处理', '锥形设计', '即刻负重', '性价比高'] },
    { id: 12, name: '骨粉填充材料 Bio-Oss', category: 'implant', categoryName: '种植耗材', icon: '🧱', price: 880, unit: '瓶', desc: '天然无机牛骨基质，多孔结构，优异的骨传导性，引导骨再生金标准', specs: ['天然骨基质', '多孔结构', '骨传导性佳', 'GBR首选'] },
    // 一次性耗材
    { id: 13, name: '医用外科口罩（三层）', category: 'consumable', categoryName: '一次性耗材', icon: '😷', price: 45, unit: '盒/50只', desc: '三层防护医用口罩，BFE>99%，舒适透气，适合长时间佩戴', specs: ['BFE>99%', '三层防护', '舒适耳带', '独立包装'] },
    { id: 14, name: '一次性口腔检查包', category: 'consumable', categoryName: '一次性耗材', icon: '🩺', price: 8.5, unit: '套', desc: '含检查盘、口镜、探针、镊子，EO灭菌，即开即用，方便卫生', specs: ['含全套工具', 'EO灭菌', '开袋即用', '独立包装'] },
    { id: 15, name: '无粉丁腈检查手套', category: 'consumable', categoryName: '一次性耗材', icon: '🧤', price: 68, unit: '盒/100只', desc: '医用级无粉丁腈手套，抗穿刺，防过敏，适合各种牙科操作', specs: ['无粉设计', '抗穿刺', '防过敏', '多种尺码'] },
    { id: 16, name: '一次性吸唾管', category: 'consumable', categoryName: '一次性耗材', icon: '💧', price: 28, unit: '袋/100根', desc: '透明吸唾管，柔软不伤组织，管径合适，吸力均匀，即弃式使用', specs: ['柔软材质', '透明设计', '均匀吸力', '100根装'] },
    // 设备器械
    { id: 17, name: 'NSK PANA-MAX 高速手机', category: 'equipment', categoryName: '设备器械', icon: '⚙️', price: 3200, unit: '把', desc: '日本NSK高速涡轮手机，陶瓷轴承，静音运转，持久耐用', specs: ['日本原装', '陶瓷轴承', '静音设计', '四孔喷雾'], badge: '品质' },
    { id: 18, name: '啄木鸟 PT3 牙周治疗仪', category: 'equipment', categoryName: '设备器械', icon: '🦿', price: 6800, unit: '台', desc: '国产高端牙周治疗仪，超声波技术，高效舒适，操作便捷', specs: ['超声技术', '牙周专用', '高效舒适', '智能调频'] },
    { id: 19, name: 'LED光固化灯', category: 'equipment', categoryName: '设备器械', icon: '💡', price: 1280, unit: '把', desc: '高功率LED固化灯，多波长输出，快速固化，内置电池持久续航', specs: ['LED光源', '多波长', '快速固化', '无线设计'] },
    { id: 20, name: '根管治疗马达', category: 'equipment', categoryName: '设备器械', icon: '⚡', price: 4500, unit: '台', desc: '根管治疗专用马达，精准扭矩控制，自动反转，多种模式可选', specs: ['精准扭矩', '自动反转', '多种模式', '静音马达'] },
];

// ==================== 全局状态 ====================
const state = {
    cart: [],
    currentFilter: 'all',
    searchQuery: '',
};

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderCategories();
    renderProducts();
    setupEventListeners();
    updateCartUI();
});

// ==================== 渲染分类 ====================
function renderCategories() {
    const grid = document.getElementById('categoryGrid');
    grid.innerHTML = categories.map(cat => `
        <div class="category-card" data-category="${cat.id}" style="border-top: 3px solid ${cat.color}">
            <span class="category-icon">${cat.icon}</span>
            <h3>${cat.name}</h3>
            <p>${cat.count}+ 种商品</p>
        </div>
    `).join('');

    // 分类点击事件
    grid.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const catId = card.dataset.category;
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            const tab = document.querySelector(`.filter-tab[data-filter="${catId}"]`);
            if (tab) tab.classList.add('active');
            state.currentFilter = catId;
            renderProducts();
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ==================== 渲染商品 ====================
function renderProducts() {
    let filtered = products;
    if (state.currentFilter !== 'all') {
        filtered = products.filter(p => p.category === state.currentFilter);
    }
    if (state.searchQuery) {
        const q = state.searchQuery.toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q)
        );
    }

    const grid = document.getElementById('productGrid');
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:60px 0;color:#94a3b8;">
                <div style="font-size:48px;margin-bottom:12px;">📦</div>
                <p>没有找到相关商品</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card" data-id="${p.id}">
            <div class="product-image">
                ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
                ${p.icon}
            </div>
            <div class="product-info">
                <div class="product-category">${p.categoryName}</div>
                <div class="product-name" title="${p.name}">${p.name}</div>
                <div class="product-desc">${p.desc}</div>
                <div class="product-footer">
                    <span class="product-price">¥${p.price.toFixed(2)}<span class="unit">/${p.unit}</span></span>
                    <button class="btn-sm btn-add" data-action="add" data-id="${p.id}">加入购物车</button>
                </div>
            </div>
        </div>
    `).join('');

    // 商品点击事件
    grid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="add"]')) return;
            const id = parseInt(card.dataset.id);
            openProductModal(id);
        });
    });

    // 加入购物车按钮
    grid.querySelectorAll('[data-action="add"]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id, 1);
        });
    });
}

// ==================== 商品详情弹窗 ====================
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const overlay = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');

    content.innerHTML = `
        <div class="modal-body">
            <div class="modal-image">${product.icon}</div>
            <div class="modal-details">
                <div class="modal-category">${product.categoryName} ${product.badge ? '· ' + product.badge : ''}</div>
                <h3 class="modal-name">${product.name}</h3>
                <p class="modal-desc">${product.desc}</p>
                <div class="modal-specs">
                    <h4>产品规格</h4>
                    <ul>${product.specs.map(s => `<li>${s}</li>`).join('')}</ul>
                </div>
                <div class="modal-price-row">
                    <span class="modal-price">¥${product.price.toFixed(2)}</span>
                    <span style="color:#94a3b8;font-size:14px;">/${product.unit}</span>
                    <div class="modal-qty" style="margin-left:auto;">
                        <button id="modalQtyMinus">−</button>
                        <span id="modalQty">1</span>
                        <button id="modalQtyPlus">+</button>
                    </div>
                </div>
                <button class="btn-primary btn-block" id="modalAddBtn">加入购物车</button>
            </div>
        </div>
    `;

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    let qty = 1;
    const qtyEl = document.getElementById('modalQty');
    const updateQty = (delta) => {
        qty = Math.max(1, qty + delta);
        qtyEl.textContent = qty;
    };

    document.getElementById('modalQtyPlus').addEventListener('click', () => updateQty(1));
    document.getElementById('modalQtyMinus').addEventListener('click', () => updateQty(-1));
    document.getElementById('modalAddBtn').addEventListener('click', () => {
        addToCart(id, qty);
        closeModal();
    });
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== 购物车 ====================
function loadCartFromStorage() {
    try {
        state.cart = JSON.parse(localStorage.getItem('dental_cart') || '[]');
    } catch { state.cart = []; }
}

function saveCartToStorage() {
    localStorage.setItem('dental_cart', JSON.stringify(state.cart));
}

function addToCart(productId, qty) {
    const existing = state.cart.find(i => i.productId === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        state.cart.push({ productId, qty });
    }
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
    showToast('已加入购物车');
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(i => i.productId !== productId);
    saveCartToStorage();
    updateCartUI();
    renderCartItems();
}

function updateCartQty(productId, delta) {
    const item = state.cart.find(i => i.productId === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
    } else {
        saveCartToStorage();
        updateCartUI();
        renderCartItems();
    }
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function renderCartItems() {
    const container = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');

    if (state.cart.length === 0) {
        container.innerHTML = '<div class="cart-empty">购物车是空的</div>';
        footer.style.display = 'none';
        return;
    }

    footer.style.display = 'block';

    let total = 0;
    container.innerHTML = state.cart.map(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return '';
        const subtotal = product.price * item.qty;
        total += subtotal;
        return `
            <div class="cart-item">
                <div class="cart-item-image">${product.icon}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name" title="${product.name}">${product.name}</div>
                    <div class="cart-item-price">¥${subtotal.toFixed(2)}</div>
                </div>
                <div class="cart-item-qty">
                    <button data-action="minus" data-id="${product.id}">−</button>
                    <span>${item.qty}</span>
                    <button data-action="plus" data-id="${product.id}">+</button>
                </div>
                <button class="cart-item-remove" data-action="remove" data-id="${product.id}">🗑️</button>
            </div>
        `;
    }).join('');

    document.getElementById('cartTotal').textContent = `¥${total.toFixed(2)}`;

    // 购物车操作事件
    container.querySelectorAll('[data-action="minus"]').forEach(btn =>
        btn.addEventListener('click', () => updateCartQty(parseInt(btn.dataset.id), -1)));
    container.querySelectorAll('[data-action="plus"]').forEach(btn =>
        btn.addEventListener('click', () => updateCartQty(parseInt(btn.dataset.id), 1)));
    container.querySelectorAll('[data-action="remove"]').forEach(btn =>
        btn.addEventListener('click', () => removeFromCart(parseInt(btn.dataset.id))));
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = sidebar.classList.contains('active');

    if (isOpen) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    } else {
        renderCartItems();
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// ==================== Toast ====================
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('active'), 2000);
}

// ==================== 搜索 ====================
function handleSearch() {
    const input = document.getElementById('searchInput');
    state.searchQuery = input.value.trim();
    renderProducts();
    if (state.searchQuery) {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== 事件监听 ====================
function setupEventListeners() {
    // 搜索
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // 分类过滤
    document.getElementById('filterTabs').addEventListener('click', (e) => {
        const tab = e.target.closest('.filter-tab');
        if (!tab) return;
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        state.currentFilter = tab.dataset.filter;
        renderProducts();
    });

    // 购物车
    document.getElementById('cartBtn').addEventListener('click', toggleCart);
    document.getElementById('cartClose').addEventListener('click', toggleCart);
    document.getElementById('cartOverlay').addEventListener('click', toggleCart);

    // 结算
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (state.cart.length === 0) return;
        showToast('结算功能开发中，请联系客服下单');
    });

    // 弹窗关闭
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeModal();
    });

    // 键盘关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            if (document.getElementById('cartSidebar').classList.contains('active')) {
                toggleCart();
            }
        }
    });

    // Dify 聊天窗口开关
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotMinimize = document.getElementById('chatbotMinimize');
    const chatbotBadge = document.getElementById('chatbotBadge');

    chatbotToggle.addEventListener('click', () => {
        const isVisible = chatbotWindow.style.display !== 'none';
        chatbotWindow.style.display = isVisible ? 'none' : 'flex';
        chatbotToggle.querySelector('.chatbot-icon').textContent = isVisible ? '💬' : '✕';
        if (chatbotBadge) chatbotBadge.style.display = isVisible ? 'block' : 'none';
    });

    chatbotMinimize.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
        chatbotToggle.querySelector('.chatbot-icon').textContent = '💬';
        if (chatbotBadge) chatbotBadge.style.display = 'block';
    });

    // 初始化购物车渲染
    renderCartItems();
}
