function hideList(menu) {
    menu.classList.remove('show');
    menu.style.display = '';
    menu.style.visibility = '';
}

function showList(e) {
    const targetBox = e.target.closest('[data-target]');
    if (targetBox) {
        const menuId = targetBox.getAttribute('data-target');
        const menu = document.getElementById(menuId);
        if (menu) {
            menu.style.display = 'flex';
            menu.style.visibility = 'hidden';
            const menuRect = menu.getBoundingClientRect();

            const rect = targetBox.getBoundingClientRect();
            menu.style.top = rect.bottom + 'px';
            menu.style.left = rect.right - menuRect.width + 'px';
            menu.style.visibility = 'visible';
            menu.classList.add('show');
        }
    }
}

document.addEventListener('click', (e) => {
    const openMenus = document.querySelectorAll('.list.show');
    openMenus.forEach(menu => {
        const targetBox = document.querySelector(`[data-target="${menu.id}"]`);
        if (!menu.contains(e.target) && !targetBox.contains(e.target)) {
            hideList(menu);
        }
    });

    const menuItem = e.target.closest('.list span');
    if (menuItem) {
        const menu = menuItem.closest('.list');

        const input = document.querySelector(`[data-input="${menu.id}"]`);
        if (input) {
            input.value = menuItem.innerText;
        }

        const targetBox = document.querySelector(`[data-target="${menu.id}"]`);
        if (targetBox) {
            const span = targetBox.querySelector('span');
            if (span) {
                span.innerText = menuItem.innerText;
            }
        }

        hideList(menu);
        return;
    }

    showList(e);
});

window.addEventListener('scroll', () => {
    document.querySelectorAll('.list.show').forEach(menu => {
        hideList(menu);
    });
});

window.addEventListener('resize', () => {
    document.querySelectorAll('.list.show').forEach(menu => {
        hideList(menu);
    });
});

// Main Menu Mobile ...

const x = document.querySelector('.openMenu');
const y = document.querySelector('.closeMenu');
const z = document.querySelector('header');

x.addEventListener('click', () => {
    z.classList.add('show');
});

y.addEventListener('click', () => {
    z.classList.remove('show');
});

// Swiper Options Car ...
if (document.getElementById("boxes")) {
    (function () {
        const BREAKPOINT = 768;
        const container = document.getElementById("boxes");
        const originalHTML = container.innerHTML; // نحفظ المحتوى الأصلي
        let swiperInstance = null;
        let isTransformed = false;

        function initSwiper() {
            if (swiperInstance || isTransformed || window.innerWidth > BREAKPOINT) return;

            const tempDiv = document.createElement("div");
            tempDiv.innerHTML = originalHTML;
            const boxes = tempDiv.children;

            const wrapper = document.createElement("div");
            wrapper.className = "swiper-wrapper";

            for (const box of boxes) {
                const slide = document.createElement("div");
                slide.className = "swiper-slide";
                slide.appendChild(box.cloneNode(true));
                wrapper.appendChild(slide);
            }

            container.innerHTML = "";
            container.appendChild(wrapper);
            container.classList.add("swiper");

            swiperInstance = new Swiper(container, {
                slidesPerView: 1.25,
                spaceBetween: 18,
                loop: true,
                centeredSlides: true,
            });

            isTransformed = true;
        }

        function destroySwiper() {
            if (!swiperInstance) return;

            swiperInstance.destroy(true, true);
            swiperInstance = null;
            isTransformed = false;

            container.classList.remove("swiper");
            container.innerHTML = originalHTML;
        }

        function handleResize() {
            if (window.innerWidth <= BREAKPOINT) {
                initSwiper();
            } else {
                destroySwiper();
            }
        }

        window.addEventListener("resize", handleResize);
        window.addEventListener("DOMContentLoaded", handleResize);
    })();
}

// Swiper Our Clients ...

const swiper = new Swiper('.swiperOurClients', {
    loop: true,
    slidesPerView: 1.8,
    spaceBetween: 30,
    centeredSlides: true,
    navigation: {
        nextEl: '.swiperOurClients .btnsNextPrev .next',
        prevEl: '.swiperOurClients .btnsNextPrev .prev',
    },
    watchSlidesProgress: true,
    watchSlidesVisibility: true,
    breakpoints: {
        0: {
            slidesPerView: 1.2,
            spaceBetween: 0,
        },
        768: {
            slidesPerView: 1.2,
            spaceBetween: 30,
        },
        992: {
            slidesPerView: 1.5,
        },
        1200: {
            slidesPerView: 1.8
        }
    }
});

// FAQ ...

document.querySelectorAll('.boxQuestion span').forEach(function (xButton) {
    xButton.addEventListener('click', function () {
        const boxQuestion = xButton.closest('.boxQuestion');

        if (boxQuestion.classList.contains('active')) {
            boxQuestion.classList.remove('active');
        } else {
            document.querySelectorAll('.boxQuestion').forEach(function (box) {
                box.classList.remove('active');
            });
            boxQuestion.classList.add('active');
        }
    });
});

// Swiper Hero Who Us ...
new Swiper('.heroWhoUs .swiper', {
    loop: true,
    pagination: {
        el: '.heroWhoUs .swiper-pagination',
        clickable: true,
    },
});

// Header ...
const header = document.querySelector('header');
const headerMobile = document.querySelector('.headerMobile');

if (header && headerMobile) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('down', 'container');
            headerMobile.classList.add('down', 'container');
        } else {
            header.classList.remove('down', 'container');
            headerMobile.classList.remove('down', 'container');
        }
    });
}

// Tabs ...

// كود التابات مع تفعيل تلقائي عند التحميل
const tabs = document.querySelectorAll('[data-tab]');
const contents = document.querySelectorAll('[data-content]');

// دالة لتفعيل تاب معين
function activateTab(tab) {
    const target = tab.dataset.tab;

    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');
    document.querySelector(`[data-content="${target}"]`).classList.add('active');
}

// تفعيل التاب اللي عليه active مسبقًا عند التحميل
const initialTab = document.querySelector('[data-tab].active') || tabs[0];
if (initialTab) activateTab(initialTab);

// إضافة حدث النقر على كل تاب
tabs.forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab));
});