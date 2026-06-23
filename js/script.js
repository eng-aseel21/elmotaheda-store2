 // State variables
let cart = [];
let favorites = [];

// الصور الافتراضية بدقة متناهية (تم تنظيف روابط الصور المباشرة)
const defaultProducts = [
    {id: 101, title: 'لابتوب إتش بي إكس 360', price: 25000, cat: 'laptop', img: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400'},
    {id: 102, title: 'ماك بوك برو M1', price: 96853, cat: 'laptop', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=400'},
    {id: 103, title: 'لابتوب لاتيوتود 7400', price: 12400, cat: 'laptop', img: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&q=80&w=400'},
    {id: 104, title: 'لابتوب للألعاب (LOQ)', price: 57499, cat: 'laptop', img: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=400'},
    {id: 201, title: 'ماوس لاسلكي', price: 1199, cat: 'accessory', img: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400'},
    {id: 202, title: 'لوحة مفاتيح لاسلكية', price: 1800, cat: 'accessory', img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=400'},
    {id: 203, title: 'جراب لابتوب', price: 555, cat: 'accessory', img: 'https://images.unsplash.com/photo-1625766763788-95dcce9bf5ac?auto=format&fit=crop&q=80&w=400'},
    {id: 204, title: 'شنطة لابتوب', price: 1237, cat: 'accessory', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400'}
];

// Initial default customer reviews
const defaultReviews = [
    {name: 'أيمن علاء', text: 'سعر مناسب جداً مقارنة بالإمكانيات، وأنصح أي حد يشتري منهم.'},
    {name: 'يوسف محمود', text: 'الجهاز حالته ممتازة زي الجديد بالظبط.. والتعامل كان محترم جداً.'},
    {name: 'يارا عبد الله', text: 'خدمة ممتازة وسريعة، واستلمت الجهاز في وقت قصير جداً.'}
];

let products = [...defaultProducts];
let reviews = [...defaultReviews];

// معالجة الأخطاء ومزامنة البيانات التالتة لمنع اختفائها أو اختلاطها بالأقسام
window.addEventListener('DOMContentLoaded', () => {
    const savedProducts = localStorage.getItem('motaheda_products');
    if (savedProducts) {
        try {
            let parsed = JSON.parse(savedProducts);
            products = parsed.map(p => {
                if (!p.title && p.name) p.title = p.name;
                
                const original = defaultProducts.find(dp => dp.id === p.id || dp.title === p.title);
                if (original) {
                    if (!p.cat) p.cat = original.cat;
                    if (!p.img || p.img.includes('placeholder')) p.img = original.img;
                }
                
                if (!p.cat) {
                    const lowerTitle = (p.title || "").toLowerCase();
                    if (lowerTitle.includes('ماوس') || lowerTitle.includes('لوحة') || lowerTitle.includes('شنطة') || lowerTitle.includes('جراب') || lowerTitle.includes('سماعة') || lowerTitle.includes('شاحن') || lowerTitle.includes('اكسسوار')) {
                        p.cat = 'accessory';
                    } else {
                        p.cat = 'laptop';
                    }
                }
                
                if (!p.img || p.img.includes('placeholder')) {
                    p.img = p.cat === 'laptop' 
                        ? 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400'
                        : 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400';
                }
                return p;
            });
            localStorage.setItem('motaheda_products', JSON.stringify(products));
        } catch(e) {
            products = [...defaultProducts];
            localStorage.setItem('motaheda_products', JSON.stringify(products));
        }
    } else {
        localStorage.setItem('motaheda_products', JSON.stringify(products));
    }

    const savedReviews = localStorage.getItem('motaheda_reviews');
    if (savedReviews) {
        reviews = JSON.parse(savedReviews);
    } else {
        localStorage.setItem('motaheda_reviews', JSON.stringify(reviews));
    }

    renderCatalog();
    renderReviews();
    updateBadges();
});

function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    renderCatalog(query);
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

function handleMobileLinkClick(hash) {
    const menu = document.getElementById('mobile-menu');
    menu.classList.add('hidden');
    if (hash) {
        window.location.hash = hash;
    }
}

function renderCatalog(filterQuery = '') {
    const laptopsContainer = document.getElementById('laptops-container');
    const accessoriesContainer = document.getElementById('accessories-container');
    
    laptopsContainer.innerHTML = '';
    accessoriesContainer.innerHTML = '';

    let laptopCount = 0;
    let accessoryCount = 0;

    const fallbackLaptopSvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%23113271'><rect width='100' height='100' rx='10' fill='%23f1f5f9'/><path d='M20 30h60v35H20z' fill='none' stroke='%23113271' stroke-width='4'/><path d='M15 70h70v5H15z' fill='%23113271'/></svg>`;
    const fallbackAccessorySvg = `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' fill='%23ffbe1a'><rect width='100' height='100' rx='10' fill='%23fffbeb'/><circle cx='50' cy='50' r='25' fill='none' stroke='%23ffbe1a' stroke-width='4'/></svg>`;

    products.forEach(p => {
        if (filterQuery && !p.title.toLowerCase().includes(filterQuery)) {
            return;
        }

        const isFav = favorites.includes(p.id);
        const favColorClass = isFav ? 'text-red-500' : 'text-slate-400';
        const fallbackImg = p.cat === 'laptop' ? fallbackLaptopSvg : fallbackAccessorySvg;

        const cardHtml = `
            <div class="bg-white rounded-2xl overflow-hidden border border-motaheda-borderGray shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div class="relative">
                    <span class="absolute top-3 right-3 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full">مميز</span>
                    <button onclick="toggleFav(${p.id})" class="absolute top-3 left-3 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white text-slate-400 transition-colors z-10">
                        <i class="fa-solid fa-heart text-xs ${favColorClass}" id="fav-${p.id}"></i>
                    </button>
                    ${p.cat === 'accessory' ? 
                        `<div class="p-2 relative">
                            <div class="bg-slate-100 arched-card-top overflow-hidden">
                                <img src="${p.img}" onerror="this.onerror=null; this.src='${fallbackImg}'" alt="${p.title}" class="w-full h-40 object-contain p-4 mix-blend-multiply">
                            </div>
                        </div>` :
                        `<img src="${p.img}" onerror="this.onerror=null; this.src='${fallbackImg}'" alt="${p.title}" class="w-full h-40 object-cover">`
                    }
                </div>
                <div class="p-4 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 class="font-bold text-sm text-motaheda-navy">${p.title}</h3>
                        <p class="text-[11px] text-motaheda-textGray leading-relaxed line-clamp-2 mt-1">جهاز ممتاز بحالة كسر الزيرو مع فترة ضمان ممتدة.</p>
                    </div>
                    <div class="space-y-2">
                        <span class="text-motaheda-navy font-extrabold text-sm block">${p.price.toLocaleString('ar-EG')} جنيه</span>
                        <button onclick="addToCart(${p.id}, '${p.title}', ${p.price})" class="w-full py-2 bg-motaheda-blueBtn hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-2 space-x-reverse">
                            <i class="fa-solid fa-basket-shopping"></i><span>اشتري الآن</span>
                        </button>
                    </div>
                </div>
            </div>
        `;

        if (p.cat === 'laptop') {
            laptopsContainer.innerHTML += cardHtml;
            laptopCount++;
        } else {
            accessoriesContainer.innerHTML += cardHtml;
            accessoryCount++;
        }
    });

    document.getElementById('laptops-count').innerText = `${laptopCount} جهاز متوفر`;
    document.getElementById('accessories-count').innerText = `${accessoryCount} منتج متوفر`;
}

function addCustomerReview(e) {
    e.preventDefault();
    const name = document.getElementById('rev-user-name').value.trim();
    const text = document.getElementById('rev-user-text').value.trim();

    if (name && text) {
        reviews.unshift({ name, text });
        localStorage.setItem('motaheda_reviews', JSON.stringify(reviews));
        document.getElementById('review-form').reset();
        renderReviews();
        showToast('✨ تم إرسال مراجعتك بنجاح!');
    }
}

function renderReviews() {
    const container = document.getElementById('reviews-container');
    container.innerHTML = '';

    reviews.forEach((r, idx) => {
        const isNavy = idx === 1;
        const cardClass = isNavy 
            ? 'bg-motaheda-navy text-white p-6 rounded-2xl shadow-xl text-center relative pt-12 transform md:-translate-y-2'
            : 'bg-white p-6 rounded-2xl border border-motaheda-borderGray shadow-sm text-center relative pt-12';
        
        const titleClass = isNavy ? 'font-bold text-white text-sm' : 'font-bold text-motaheda-navy text-sm';
        const textClass = isNavy ? 'text-slate-100 text-[11px] mt-2' : 'text-motaheda-textGray text-[11px] mt-2';

        container.innerHTML += `
            <div class="${cardClass}">
                <div class="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 absolute -top-6 left-1/2 transform -translate-x-1/2 border-2 ${isNavy ? 'border-motaheda-navy' : 'border-white'}">
                    <i class="fa-solid fa-user text-slate-400"></i>
                </div>
                <h3 class="${titleClass}">${r.name}</h3>
                <p class="${textClass}">${r.text}</p>
            </div>
        `;
    });
}

function toggleFav(id) {
    const index = favorites.indexOf(id);
    const icon = document.getElementById(`fav-${id}`);

    if (index === -1) {
        favorites.push(id);
        if (icon) {
            icon.classList.remove('text-slate-400');
            icon.classList.add('text-red-500');
        }
        showToast('تمت الإضافة إلى المفضلة ❤️');
    } else {
        favorites.splice(index, 1);
        if (icon) {
            icon.classList.remove('text-red-500');
            icon.classList.add('text-slate-400');
        }
        showToast('تمت الإزالة من المفضلة 💔');
    }
    updateBadges();
    if (!document.getElementById('fav-drawer').classList.contains('hidden')) {
        renderFavorites();
    }
}

function addToCart(id, title, price) {
    const exist = cart.find(item => item.id === id);
    if (exist) {
        exist.qty += 1;
    } else {
        cart.push({ id, title, price, qty: 1 });
    }
    updateBadges();
    openCart();
    showToast('تمت إضافة المنتج إلى السلة 🛒');
}

function changeQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateBadges();
    renderCart();
}

function clearAllCart() {
    cart = [];
    updateBadges();
    renderCart();
}

function updateBadges() {
    const cartBadge = document.getElementById('cart-badge');
    const favBadge = document.getElementById('fav-badge');

    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    if (totalQty > 0) {
        cartBadge.innerText = totalQty;
        cartBadge.classList.remove('hidden');
    } else {
        cartBadge.classList.add('hidden');
    }

    if (favorites.length > 0) {
        favBadge.innerText = favorites.length;
        favBadge.classList.remove('hidden');
    } else {
        favBadge.classList.add('hidden');
    }
}

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalText = document.getElementById('cart-total');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 text-center py-8">السلة فارغة حالياً.</p>`;
        totalText.innerText = '0 جنيه';
        return;
    }

    let sum = 0;
    cart.forEach(item => {
        sum += item.price * item.qty;
        container.innerHTML += `
            <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                    <h4 class="font-bold text-xs text-motaheda-navy">${item.title}</h4>
                    <p class="text-[11px] text-motaheda-textGray">${item.price.toLocaleString('ar-EG')} جنيه</p>
                </div>
                <div class="flex items-center space-x-2 space-x-reverse bg-slate-100 px-2 py-1 rounded-lg">
                    <button onclick="changeQty(${item.id}, 1)" class="text-xs font-bold">+</button>
                    <span class="text-xs px-1">${item.qty}</span>
                    <button onclick="changeQty(${item.id}, -1)" class="text-xs font-bold">-</button>
                </div>
            </div>
        `;
    });
    totalText.innerText = sum.toLocaleString('ar-EG') + ' جنيه';
}

function openCart() {
    document.getElementById('cart-drawer').classList.remove('hidden');
    renderCart();
}
function closeCart() {
    document.getElementById('cart-drawer').classList.add('hidden');
}
function openFavorites() {
    document.getElementById('fav-drawer').classList.remove('hidden');
    renderFavorites();
}
function closeFavorites() {
    document.getElementById('fav-drawer').classList.add('hidden');
}

function renderFavorites() {
    const container = document.getElementById('fav-items');
    container.innerHTML = '';

    if (favorites.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-400 text-center py-8">المفضلة فارغة.</p>`;
        return;
    }

    favorites.forEach(id => {
        const p = products.find(item => item.id === id);
        if (p) {
            container.innerHTML += `
                <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                    <h4 class="font-bold text-xs text-motaheda-navy">${p.title}</h4>
                    <button onclick="addToCart(${p.id}, '${p.title}', ${p.price})" class="px-3 py-1 bg-motaheda-blueBtn text-white text-[10px] rounded-lg">نقل للسلة</button>
                </div>
            `;
        }
    });
}

function checkoutCart() {
    document.getElementById('cart-items').innerHTML = `<p class="text-xs text-green-600 text-center font-bold py-8">تم تسجيل طلبك بنجاح! سيتم التواصل معك قريباً.</p>`;
    cart = [];
    document.getElementById('cart-total').innerText = '0 جنيه';
    updateBadges();
}

function handleMessageSubmit(e) {
    e.preventDefault();
    const feedback = document.getElementById('success-feedback');
    feedback.classList.remove('hidden');
    setTimeout(() => {
        feedback.classList.add('hidden');
        e.target.reset();
    }, 5000);
}

function showToast(message) {
    const toast = document.getElementById('custom-toast');
    const toastText = document.getElementById('toast-text');
    toastText.innerText = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function openAdminGate() {
    document.getElementById('admin-password-input').value = '';
    document.getElementById('gate-error').classList.add('hidden');
    document.getElementById('admin-gate-modal').classList.remove('hidden');
}

function closeAdminGate() {
    document.getElementById('admin-gate-modal').classList.add('hidden');
}

function verifyAdminPassword() {
    const input = document.getElementById('admin-password-input').value;
    if (input === '0339') {
        closeAdminGate();
        openAdminDashboard();
    } else {
        document.getElementById('gate-error').classList.remove('hidden');
    }
}

function openAdminDashboard() {
    document.getElementById('admin-dashboard-modal').classList.remove('hidden');
    renderAdminTable();
}

function closeAdminDashboard() {
    document.getElementById('admin-dashboard-modal').classList.add('hidden');
}

function renderAdminTable() {
    const tableBody = document.getElementById('admin-products-table');
    tableBody.innerHTML = '';
    products.forEach(p => {
        tableBody.innerHTML += `
            <tr class="border-b text-xs">
                <td class="p-2 font-semibold text-slate-800">${p.title}</td>
                <td class="p-2 text-slate-500">${p.cat === 'laptop' ? 'لابتوب' : 'إكسسوار'}</td>
                <td class="p-2 font-bold">${p.price.toLocaleString('ar-EG')} جنيه</td>
                <td class="p-2">
                    <button onclick="deleteProductByAdmin(${p.id})" class="text-red-500 hover:text-red-700 font-bold"><i class="fa-solid fa-trash-can"></i> حذف</button>
                </td>
            </tr>
        `;
    });
}

function saveNewProduct(e) {
    e.preventDefault();
    const title = document.getElementById('add-p-title').value.trim();
    const price = parseInt(document.getElementById('add-p-price').value);
    const cat = document.getElementById('add-p-cat').value;
    let img = document.getElementById('add-p-img').value.trim();

    if (!img) {
        img = cat === 'laptop' 
            ? '[https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400](https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=400)'
            : '[https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400](https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&q=80&w=400)';
    }

    const newId = Date.now();
    products.push({ id: newId, title, price, cat, img });
    localStorage.setItem('motaheda_products', JSON.stringify(products));
    
    document.getElementById('admin-add-form').reset();
    renderAdminTable();
    renderCatalog();
    showToast('✨ تم إضافة المنتج الجديد بنجاح!');
}

function deleteProductByAdmin(id) {
    products = products.filter(p => p.id !== id);
    localStorage.setItem('motaheda_products', JSON.stringify(products));
    renderAdminTable();
    renderCatalog();
    showToast('تم حذف المنتج بنجاح.');
}

const apiKey = ""; 

function toggleAiAssistant() {
    const chatContainer = document.getElementById('ai-chat-container');
    chatContainer.classList.toggle('hidden');
}

async function sendAiMessage() {
    const inputField = document.getElementById('ai-user-input');
    const messageText = inputField.value.trim();
    if (!messageText) return;

    appendMessage(messageText, 'user');
    inputField.value = '';
    await getGeminiResponse(messageText);
}

async function sendQuickPrompt(promptText) {
    appendMessage(promptText, 'user');
    await getGeminiResponse(promptText);
}

function handleAiInputKey(event) {
    if (event.key === 'Enter') {
        sendAiMessage();
    }
}

function appendMessage(text, sender) {
    const chatMessages = document.getElementById('ai-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `flex items-start space-x-2 space-x-reverse ${sender === 'user' ? 'justify-end' : ''}`;
    
    const bgClass = sender === 'user' ? 'bg-motaheda-blueBtn text-white rounded-tl-none' : 'bg-white border text-slate-700 rounded-tr-none';
    messageDiv.innerHTML = `<div class="${bgClass} p-2.5 rounded-2xl shadow-sm max-w-[85%] leading-relaxed">${text}</div>`;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function appendLoadingIndicator() {
    const chatMessages = document.getElementById('ai-messages');
    const loadingDiv = document.createElement('div');
    loadingDiv.id = 'ai-loading-bubble';
    loadingDiv.className = 'flex items-start space-x-2 space-x-reverse';
    loadingDiv.innerHTML = `<div class="bg-white border p-2.5 rounded-2xl text-slate-400">✨ تفكير عميق...</div>`;
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeLoadingIndicator() {
    const indicator = document.getElementById('ai-loading-bubble');
    if (indicator) indicator.remove();
}

async function getGeminiResponse(userQuery) {
    if (!apiKey) {
        appendMessage("تنبيه: يرجى توفير كود تفعيل صالح للـ Gemini API لاستقبال المحادثات الحية والمباشرة.", 'bot');
        return;
    }

    appendLoadingIndicator();
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const currentInventory = products.map(p => `- ${p.title} (${p.cat === 'laptop' ? 'لابتوب' : 'إكسسوار'}): السعر ${p.price.toLocaleString('ar-EG')} جنيه.`).join('\n');

    const systemPrompt = `أنت مساعد مبيعات ذكي ومحبوب جداً لمتجر "ألمتحده للاستيراد والتصدير" لبيع أجهزة اللابتوب كسر الزيرو في طنطا، مصر.
    هذا هو مخزون المحل الحالي بدقة:\n${currentInventory}\n
    جاوب العميل دائماً باللغة العربية الفصحى أو اللهجة المصرية اللطيفة والذكية والمختصرة جداً، وقدم له الترشيح الأنسب لميزانيته واحتياجاته دون ذكر أي أكواد برمجية.`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    let responseText = "";
    let delay = 1000;

    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const data = await response.json();
                responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
                break;
            }
        } catch (error) {}
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
    }

    removeLoadingIndicator();
    appendMessage(responseText || "عذراً، الخادم مضغوط حالياً. أعد المحاولة مجدداً.", 'bot');
}

async function summarizeReviews() {
    if (!apiKey) {
        showToast("تنبيه: يرجى تفعيل مفتاح الـ API أولاً.");
        return;
    }

    const summaryContainer = document.getElementById('review-summary-container');
    const summaryText = document.getElementById('review-summary-text');
    
    summaryText.innerText = "✨ جارٍ قراءة آراء العملاء وتلخيصها بذكاء...";
    summaryContainer.classList.remove('hidden');

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;
    
    const reviewsContext = reviews.map(r => `العميل (${r.name}): يقول "${r.text}"`).join('\n');

    const systemPrompt = `أنت محلل جودة وخدمات مبيعات ذكي جداً. مهمتك قراءة كافة تقييمات العملاء وتلخيصها في سطرين ممتعين وشيقين للغاية بلهجة مصرية تجذب المشترين الجدد وتبرز أمانة متجر المتحدة.`;
    const userQuery = `هذه هي قائمة التقييمات الحالية لعملائنا:\n${reviewsContext}\n\nيرجى صياغة ملخص تقييمي جذاب يبرز ثقة العملاء فينا.`;

    const payload = {
        contents: [{ parts: [{ text: userQuery }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    let summaryResult = "";
    let delay = 1000;

    for (let attempt = 0; attempt < 5; attempt++) {
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                const data = await response.json();
                summaryResult = data.candidates?.[0]?.content?.parts?.[0]?.text;
                break;
            }
        } catch (error) {}
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
    }

    summaryText.innerText = summaryResult || "لم نتمكن من تلخيص الآراء حالياً لضغط على الخادم. يرجى إعادة المحاولة.";
}

function closeSummary() {
    document.getElementById('review-summary-container').classList.add('hidden');
}
