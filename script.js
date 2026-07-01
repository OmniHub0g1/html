// قائمة الملفات - 8 منتجات
const products = [
    {
        id: 1,
        title: 'قالب احترافي 1',
        price: '9.99$',
        description: 'وصف مختصر للملف الأول، مناسب للمشاريع الصغيرة.',
        image: 'img/img1.jpg'
    },
    {
        id: 2,
        title: 'قالب احترافي 2',
        price: '14.99$',
        description: 'وصف مختصر للملف الثاني، تصميم عصري ومتجاوب.',
        image: 'img/img2.jpg'
    },
    {
        id: 3,
        title: 'قالب احترافي 3',
        price: '19.99$',
        description: 'وصف مختصر للملف الثالث، يحتوي على مميزات متقدمة.',
        image: 'img/img3.jpg'
    },
    {
        id: 4,
        title: 'قالب احترافي 4',
        price: '24.99$',
        description: 'وصف مختصر للملف الرابع، مثالي للمدونات والمواقع الشخصية.',
        image: 'img/img4.jpg'
    },
    {
        id: 5,
        title: 'قالب احترافي 5',
        price: '29.99$',
        description: 'وصف مختصر للملف الخامس، يجمع بين الأناقة والسرعة.',
        image: 'img/img5.jpg'
    },
    {
        id: 6,
        title: 'قالب احترافي 6',
        price: '34.99$',
        description: 'وصف مختصر للملف السادس، لوحات تحكم احترافية.',
        image: 'img/img6.jpg'
    },
    {
        id: 7,
        title: 'قالب احترافي 7',
        price: '39.99$',
        description: 'وصف مختصر للملف السابع، متوافق مع جميع المتصفحات.',
        image: 'img/img7.jpg'
    },
    {
        id: 8,
        title: 'قالب احترافي 8',
        price: '49.99$',
        description: 'وصف مختصر للملف الثامن، الحزمة الكاملة للمشاريع الكبيرة.',
        image: 'img/img8.jpg'
    }
];

// دالة لعرض الملفات
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            <div class="info">
                <h3>${product.title}</h3>
                <div class="price">${product.price}</div>
                <p>${product.description}</p>
                <a href="#" class="btn-buy">اشتر الآن</a>
            </div>
        </div>
    `).join('');
}

document.addEventListener('DOMContentLoaded', renderProducts);