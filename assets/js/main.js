// Menu Tabs
const menuTabs = document.querySelectorAll('.menu-tab');
const menuItemsContainer = document.getElementById('menuItems');

function renderMenu(category) {
    const items = menuData[category];
    menuItemsContainer.innerHTML = '';

    items.forEach((item, index) => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item glass rounded-2xl p-6 card-hover';
        menuItem.style.animationDelay = `${index * 0.1}s`;
        menuItem.innerHTML = `
            <div class="flex items-center justify-between mb-4">
                <div class="w-14 h-14 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center">
                    <i class="fas ${item.icon} text-2xl text-white"></i>
                </div>
                <div class="text-2xl font-bold text-amber-500">${item.price}</div>
            </div>
            <h3 class="text-xl font-bold mb-2">${item.name}</h3>
            <p class="text-gray-300 text-sm">دسته: ${
                category === 'coffee'
                    ? 'قهوه گرم'
                    : category === 'cold'
                    ? 'نوشیدنی سرد'
                    : 'غذا و دسر'
            }</p>
            <button class="w-full mt-4 py-2 bg-gradient-to-r from-amber-600 to-amber-800 rounded-lg font-bold hover:scale-105">
                <i class="fas fa-plus ml-2"></i>
                افزودن به سبد
            </button>
        `;
        menuItemsContainer.appendChild(menuItem);
    });
}

menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        menuTabs.forEach(t => t.classList.remove('active', 'bg-amber-600'));
        tab.classList.add('active', 'bg-amber-600');
        const category = tab.getAttribute('data-category');
        renderMenu(category);
    });
});

// Initial menu render
renderMenu('coffee');

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// AOS Init
AOS.init();
