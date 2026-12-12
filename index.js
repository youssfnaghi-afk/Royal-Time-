
// =============================================
// ROYAL TIME - MEN WATCHES SYSTEM
// نظام عرض ساعات الرجال
// =============================================


// =============================================
// 01. بيانات الساعات
// =============================================

const watches = [

    {
        id: 2,
        name: "Royal Chrono",
        category: "luxury",
        description: "A refined timepiece designed for elegance and distinction.",
        image: "Men-Watches/2.jpg"
    },

    {
        id: 3,
        name: "Classic Heritage",
        category: "classic",
        description: "Classic design meets timeless sophistication.",
        image: "Men-Watches/3.jpg"
    },

    {
        id: 4,
        name: "Sport Max",
        category: "sport",
        description: "A bold design for a modern lifestyle.",
        image: "Men-Watches/4.jpg"
    },

    {
        id: 5,
        name: "Royal Classic",
        category: "classic",
        description: "Elegance crafted for every occasion.",
        image: "Men-Watches/5.jpg"
    },

    {
        id: 6,
        name: "Modern Edge",
        category: "modern",
        description: "Modern details with a distinctive character.",
        image: "Men-Watches/6.jpg"
    },

    {
        id: 7,
        name: "Golden Legacy",
        category: "luxury",
        description: "A statement of luxury and precision.",
        image: "Men-Watches/7.jpg"
    },

    {
        id: 8,
        name: "Active Motion",
        category: "sport",
        description: "A powerful look with a sporty spirit.",
        image: "Men-Watches/8.jpg"
    },

    {
        id: 9,
        name: "Royal Prestige",
        category: "luxury",
        description: "Designed for those who appreciate fine details.",
        image: "Men-Watches/9.jpg"
    },

    {
        id: 10,
        name: "Modern Classic",
        category: "modern",
        description: "Where contemporary style meets timeless elegance.",
        image: "Men-Watches/10.jpg"
    }

];


// =============================================
// 02. إعدادات المعرض
// =============================================

const INITIAL_VISIBLE_COUNT = 8;

const LOAD_MORE_COUNT = 4;


// =============================================
// 03. تحديد عناصر HTML
// =============================================

const watchesGrid = document.getElementById("watches-grid");

const searchInput = document.getElementById("watch-search");

const sortSelect = document.getElementById("watch-sort");

const filterButtons = document.querySelectorAll(
    ".mec-se2 .filter-btn"
);

const loadMoreBtn = document.getElementById("load-more");

const watchCount = document.getElementById("watch-count");

const favoriteCount = document.getElementById("favorite-count");


// عناصر نافذة التفاصيل

const modal = document.getElementById("watch-modal");

const modalImage = document.getElementById("modal-image");

const modalName = document.getElementById("modal-name");

const modalDescription = document.getElementById("modal-description");

const modalModel = document.getElementById("modal-model");

const modalClose = document.getElementById("modal-close");


// التأكد من وجود عناصر HTML المطلوبة

const requiredElements = [
    watchesGrid,
    searchInput,
    sortSelect,
    loadMoreBtn,
    watchCount,
    favoriteCount,
    modal,
    modalImage,
    modalName,
    modalDescription,
    modalModel,
    modalClose
];

if (requiredElements.some(element => !element)) {

    console.error(
        "ROYAL TIME: Some required HTML elements are missing."
    );

    throw new Error("Watch system could not start.");

}


// =============================================
// 04. حالة المعرض
// =============================================

let currentCategory = "all";

let visibleCount = INITIAL_VISIBLE_COUNT;

const favorites = new Set();


// =============================================
// 05. تصفية وترتيب الساعات
// =============================================

function getFilteredWatches() {

    let result = [...watches];


    // البحث باسم الساعة

    const searchValue = searchInput.value
        .toLowerCase()
        .trim();

    if (searchValue) {

        result = result.filter(watch =>
            watch.name.toLowerCase().includes(searchValue)
        );

    }


    // تصفية حسب التصنيف

    if (currentCategory === "favorites") {

        result = result.filter(watch =>
            favorites.has(watch.id)
        );

    } else if (currentCategory !== "all") {

        result = result.filter(watch =>
            watch.category === currentCategory
        );

    }


    // الترتيب الأبجدي A-Z

    if (sortSelect.value === "az") {

        result.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    }


    // الترتيب الأبجدي Z-A

    else if (sortSelect.value === "za") {

        result.sort((a, b) =>
            b.name.localeCompare(a.name)
        );

    }


    return result;

}


// =============================================
// 06. إنشاء بطاقة الساعة
// index مسؤول عن رقم ترتيب الكارت
// =============================================

function createWatchCard(watch, index) {

    const isFavorite = favorites.has(watch.id);

    return `

        <div class="watch-card">

            <div
                class="watch-image"
                style="background-image: url('${watch.image}')"
            >

                <span class="watch-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

                <button
                    type="button"
                    class="favorite-btn ${isFavorite ? "active" : ""}"
                    data-favorite="${watch.id}"
                    aria-label="Toggle favorite"
                    aria-pressed="${isFavorite}"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>


            <div class="watch-info">

                <span>ROYAL TIME / MEN</span>

                <h4>${watch.name}</h4>

                <p>${watch.description}</p>

                <div
                    class="watch-bottom"
                    data-details="${watch.id}"
                    role="button"
                    tabindex="0"
                >

                    <span>VIEW DETAILS</span>

                    <span>↗</span>

                </div>

            </div>

        </div>

    `;

}


// =============================================
// 07. عرض الساعات
// =============================================

function renderWatches() {

    const filteredWatches = getFilteredWatches();

    const displayedWatches = filteredWatches.slice(
        0,
        visibleCount
    );


    // تنظيف المعرض قبل العرض

    watchesGrid.innerHTML = "";


    // حالة عدم وجود نتائج

    if (filteredWatches.length === 0) {

        watchesGrid.innerHTML = `

            <div class="no-watches">
                NO WATCHES FOUND
            </div>

        `;

    } else {

        // إنشاء الكروت مع تمرير رقم ترتيب كل كارت

        watchesGrid.innerHTML = displayedWatches
            .map((watch, index) => createWatchCard(watch, index))
            .join("");

    }


    // تحديث عدد الساعات

    watchCount.textContent =
        `${filteredWatches.length} TIMEPIECES`;


    // تحديث عدد المفضلة

    favoriteCount.textContent = favorites.size;


    // إظهار أو إخفاء زر عرض المزيد

    loadMoreBtn.classList.toggle(
        "hidden",
        visibleCount >= filteredWatches.length
    );

}


// =============================================
// 08. البحث الفوري
// =============================================

searchInput.addEventListener("input", () => {

    visibleCount = INITIAL_VISIBLE_COUNT;

    renderWatches();

});


// =============================================
// 09. فلاتر التصنيفات
// =============================================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        currentCategory = button.dataset.category || "all";

        visibleCount = INITIAL_VISIBLE_COUNT;

        renderWatches();

    });

});


// =============================================
// 10. ترتيب الساعات
// =============================================

sortSelect.addEventListener("change", () => {

    renderWatches();

});


// =============================================
// 11. زر عرض المزيد
// =============================================

loadMoreBtn.addEventListener("click", () => {

    visibleCount += LOAD_MORE_COUNT;

    renderWatches();

});


// =============================================
// 12. نظام المفضلة
// =============================================

watchesGrid.addEventListener("click", event => {

    const favoriteButton = event.target.closest(
        "[data-favorite]"
    );

    if (!favoriteButton) return;

    const watchId = Number(
        favoriteButton.dataset.favorite
    );

    if (favorites.has(watchId)) {

        favorites.delete(watchId);

    } else {

        favorites.add(watchId);

    }

    renderWatches();

});


// =============================================
// 13. فتح تفاصيل الساعة
// =============================================

function openWatchDetails(watchId) {

    const watch = watches.find(item =>
        item.id === watchId
    );

    if (!watch) return;


    // صورة الساعة

    modalImage.style.backgroundImage =
        `url("${watch.image}")`;


    // اسم الساعة

    modalName.textContent = watch.name;


    // وصف الساعة

    modalDescription.textContent = watch.description;


    // رقم الموديل

    modalModel.textContent =
        `MODEL NO. RT-${String(watch.id).padStart(2, "0")}`;


    // فتح النافذة

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

}


// الضغط على تفاصيل الساعة

watchesGrid.addEventListener("click", event => {

    const detailsButton = event.target.closest(
        "[data-details]"
    );

    if (!detailsButton) return;

    const watchId = Number(
        detailsButton.dataset.details
    );

    openWatchDetails(watchId);

});


// دعم لوحة المفاتيح

watchesGrid.addEventListener("keydown", event => {

    const detailsButton = event.target.closest(
        "[data-details]"
    );

    if (!detailsButton) return;

    if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        const watchId = Number(
            detailsButton.dataset.details
        );

        openWatchDetails(watchId);

    }

});


// =============================================
// 14. إغلاق نافذة التفاصيل
// =============================================

function closeWatchModal() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

}


// زر الإغلاق

modalClose.addEventListener("click", () => {

    closeWatchModal();

});


// الضغط خارج محتوى النافذة

modal.addEventListener("click", event => {

    if (event.target === modal) {

        closeWatchModal();

    }

});


// الإغلاق بزر Escape

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        modal.classList.contains("active")
    ) {

        closeWatchModal();

    }

});


// =============================================
// 15. تشغيل المعرض عند فتح الصفحة
// =============================================

renderWatches();




// ============================================================
// ROYAL TIME - WOMEN COLLECTION
// نظام قسم ساعات النساء بالكامل
// ============================================================


// ============================================================
// 01. WOMEN TITLE ANIMATION
// تأثير ظهور عنوان النساء
// ============================================================

const womenSection = document.querySelector(".women-sec2");
const womenTitle = document.querySelector(".women-title");

if (womenSection && womenTitle) {

    const titleWords = womenTitle.querySelectorAll(
        ".women-first-word, .women-second-word"
    );

    let letterIndex = 0;

    // تقسيم كل كلمة إلى حروف منفصلة

    titleWords.forEach(word => {

        const text = word.textContent.trim();

        word.textContent = "";

        [...text].forEach(letter => {

            const span = document.createElement("span");

            span.classList.add("women-letter");
            span.textContent = letter;

            span.style.setProperty("--i", letterIndex);

            word.appendChild(span);

            letterIndex++;

        });

        // مسافة زمنية بين الكلمتين

        letterIndex += 2;

    });


    // مراقبة ظهور العنوان

    const womenObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    womenSection.classList.add("active");
                } else {
                    womenSection.classList.remove("active");
                }

            });

        },
        {
            threshold: 0.4
        }
    );

    womenObserver.observe(womenTitle);

}



// ============================================================
// 02. WOMEN WATCHES SYSTEM
// نظام عرض ساعات النساء
// ============================================================

(() => {


    // ========================================================
    // 02.1 - WATCHES DATA
    // بيانات الساعات
    // ========================================================

    const womenWatches = [

        {
            id: 1,
            name: "Royal Grace",
            category: "luxury",
            description: "A beautiful timepiece crafted for elegance and distinction.",
            image: "Women-Watches/1.jpg"
        },

        {
            id: 2,
            name: "Golden Beauty",
            category: "classic",
            description: "Classic beauty meets timeless sophistication.",
            image: "Women-Watches/2.jpg"
        },

        {
            id: 3,
            name: "Diamond Touch",
            category: "luxury",
            description: "A refined design inspired by timeless luxury.",
            image: "Women-Watches/3.jpg"
        },

        {
            id: 4,
            name: "Elegant Rose",
            category: "modern",
            description: "A modern expression of feminine elegance.",
            image: "Women-Watches/4.jpg"
        },

        {
            id: 5,
            name: "Royal Princess",
            category: "luxury",
            description: "A distinctive timepiece for unforgettable moments.",
            image: "Women-Watches/5.jpg"
        },

        {
            id: 6,
            name: "Classic Pearl",
            category: "classic",
            description: "Pure elegance inspired by classic beauty.",
            image: "Women-Watches/6.jpg"
        },

        {
            id: 7,
            name: "Golden Charm",
            category: "luxury",
            description: "Luxury and precision in every detail.",
            image: "Women-Watches/7.jpg"
        },

        {
            id: 8,
            name: "Modern Lady",
            category: "modern",
            description: "Contemporary style with a graceful character.",
            image: "Women-Watches/8.jpg"
        },

        {
            id: 9,
            name: "Royal Blossom",
            category: "classic",
            description: "A timeless design with delicate details.",
            image: "Women-Watches/9.jpg"
        },

        {
            id: 10,
            name: "Golden Princess",
            category: "luxury",
            description: "A luxurious statement of feminine beauty.",
            image: "Women-Watches/10.jpg"
        },

        {
            id: 11,
            name: "Elegant Dream",
            category: "modern",
            description: "Designed for women who appreciate elegance.",
            image: "Women-Watches/11.jpg"
        },

        {
            id: 12,
            name: "Classic Royal",
            category: "classic",
            description: "Where traditional elegance meets modern design.",
            image: "Women-Watches/12.jpg"
        },

        {
            id: 13,
            name: "Golden Elegance",
            category: "luxury",
            description: "An exceptional timepiece with a luxurious spirit.",
            image: "Women-Watches/13.jpg"
        }

    ];


    // ========================================================
    // 02.2 - GALLERY SETTINGS
    // إعدادات المعرض
    // ========================================================

    const WOMEN_INITIAL_COUNT = 8;
    const WOMEN_LOAD_MORE_COUNT = 4;


    // ========================================================
    // 02.3 - HTML ELEMENTS
    // تحديد عناصر HTML
    // ========================================================

    const womenGallerySection = document.querySelector(".women-sec2");

    if (!womenGallerySection) return;

    const womenGrid = womenGallerySection.querySelector(
        "#women-watches-grid"
    );

    const womenSearch = womenGallerySection.querySelector(
        "#women-watch-search"
    );

    const womenSort = womenGallerySection.querySelector(
        "#women-watch-sort"
    );

    const womenFilters = womenGallerySection.querySelectorAll(
        "[data-women-category]"
    );

    const womenLoadMore = womenGallerySection.querySelector(
        "#women-load-more"
    );

    const womenWatchCount = womenGallerySection.querySelector(
        "#women-watch-count"
    );

    const womenFavoriteCount = womenGallerySection.querySelector(
        "#women-favorite-count"
    );


    // عناصر نافذة التفاصيل

    const womenModal = womenGallerySection.querySelector(
        "#women-watch-modal"
    );

    const womenModalImage = womenGallerySection.querySelector(
        "#women-modal-image"
    );

    const womenModalName = womenGallerySection.querySelector(
        "#women-modal-name"
    );

    const womenModalDescription = womenGallerySection.querySelector(
        "#women-modal-description"
    );

    const womenModalModel = womenGallerySection.querySelector(
        "#women-modal-model"
    );

    const womenModalClose = womenGallerySection.querySelector(
        "#women-modal-close"
    );


    // ========================================================
    // 02.4 - CHECK REQUIRED ELEMENTS
    // التأكد من وجود العناصر المطلوبة
    // ========================================================

    const requiredWomenElements = [

        womenGrid,
        womenSearch,
        womenSort,
        womenLoadMore,
        womenWatchCount,
        womenFavoriteCount,
        womenModal,
        womenModalImage,
        womenModalName,
        womenModalDescription,
        womenModalModel,
        womenModalClose

    ];

    if (requiredWomenElements.some(element => !element)) {

        console.error(
            "ROYAL TIME: Women collection elements are missing."
        );

        return;

    }


    // ========================================================
    // 02.5 - GALLERY STATE
    // حالة المعرض
    // ========================================================

    let womenCurrentCategory = "all";

    let womenVisibleCount = WOMEN_INITIAL_COUNT;

    const womenFavorites = new Set();


    // ========================================================
    // 02.6 - FILTER AND SORT
    // تصفية وترتيب الساعات
    // ========================================================

    function getFilteredWomenWatches() {

        let result = [...womenWatches];


        // البحث باسم الساعة

        const searchValue = womenSearch.value
            .toLowerCase()
            .trim();

        if (searchValue) {

            result = result.filter(watch =>
                watch.name.toLowerCase().includes(searchValue)
            );

        }


        // تصفية حسب التصنيف

        if (womenCurrentCategory === "favorites") {

            result = result.filter(watch =>
                womenFavorites.has(watch.id)
            );

        } else if (womenCurrentCategory !== "all") {

            result = result.filter(watch =>
                watch.category === womenCurrentCategory
            );

        }


        // الترتيب الأبجدي

        if (womenSort.value === "az") {

            result.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        } else if (womenSort.value === "za") {

            result.sort((a, b) =>
                b.name.localeCompare(a.name)
            );

        }


        return result;

    }


    // ========================================================
    // 02.7 - CREATE WATCH CARD
    // إنشاء بطاقة الساعة
    // ========================================================

    function createWomenWatchCard(watch, index) {

        const isFavorite = womenFavorites.has(watch.id);

        return `

            <div class="watch-card">

                <div
                    class="watch-image"
                    style="background-image: url('${watch.image}')"
                >

                    <span class="watch-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <button
                        type="button"
                        class="favorite-btn ${isFavorite ? "active" : ""}"
                        data-women-favorite="${watch.id}"
                        aria-label="Toggle favorite"
                        aria-pressed="${isFavorite}"
                    >
                        ${isFavorite ? "♥" : "♡"}
                    </button>

                </div>


                <div class="watch-info">

                    <span>ROYAL TIME / WOMEN</span>

                    <h4>${watch.name}</h4>

                    <p>${watch.description}</p>

                    <div
                        class="watch-bottom"
                        data-women-details="${watch.id}"
                        role="button"
                        tabindex="0"
                    >

                        <span>VIEW DETAILS</span>

                        <span>↗</span>

                    </div>

                </div>

            </div>

        `;

    }


    // ========================================================
    // 02.8 - RENDER WATCHES
    // عرض الساعات
    // ========================================================

    function renderWomenWatches() {

        const filteredWatches = getFilteredWomenWatches();

        const displayedWatches = filteredWatches.slice(
            0,
            womenVisibleCount
        );


        // تنظيف المعرض

        womenGrid.innerHTML = "";


        // حالة عدم وجود نتائج

        if (filteredWatches.length === 0) {

            womenGrid.innerHTML = `

                <div class="no-watches">
                    NO WATCHES FOUND
                </div>

            `;

        } else {

            womenGrid.innerHTML = displayedWatches
                .map((watch, index) =>
                    createWomenWatchCard(watch, index)
                )
                .join("");

        }


        // تحديث عدد الساعات

        womenWatchCount.textContent =
            `${filteredWatches.length} TIMEPIECES`;


        // تحديث عدد المفضلة

        womenFavoriteCount.textContent =
            womenFavorites.size;


        // إظهار وإخفاء زر عرض المزيد

        womenLoadMore.classList.toggle(
            "hidden",
            womenVisibleCount >= filteredWatches.length
        );

    }


    // ========================================================
    // 02.9 - LIVE SEARCH
    // البحث الفوري
    // ========================================================

    womenSearch.addEventListener("input", () => {

        womenVisibleCount = WOMEN_INITIAL_COUNT;

        renderWomenWatches();

    });


    // ========================================================
    // 02.10 - CATEGORY FILTERS
    // فلاتر التصنيفات
    // ========================================================

    womenFilters.forEach(button => {

        button.addEventListener("click", () => {

            womenFilters.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            womenCurrentCategory =
                button.dataset.womenCategory || "all";

            womenVisibleCount = WOMEN_INITIAL_COUNT;

            renderWomenWatches();

        });

    });


    // ========================================================
    // 02.11 - SORT WATCHES
    // ترتيب الساعات
    // ========================================================

    womenSort.addEventListener("change", () => {

        womenVisibleCount = WOMEN_INITIAL_COUNT;

        renderWomenWatches();

    });


    // ========================================================
    // 02.12 - LOAD MORE
    // عرض المزيد
    // ========================================================

    womenLoadMore.addEventListener("click", () => {

        womenVisibleCount += WOMEN_LOAD_MORE_COUNT;

        renderWomenWatches();

    });


    // ========================================================
    // 02.13 - FAVORITES SYSTEM
    // نظام المفضلة
    // ========================================================

    womenGrid.addEventListener("click", event => {

        const favoriteButton = event.target.closest(
            "[data-women-favorite]"
        );

        if (!favoriteButton) return;

        const watchId = Number(
            favoriteButton.dataset.womenFavorite
        );

        if (womenFavorites.has(watchId)) {

            womenFavorites.delete(watchId);

        } else {

            womenFavorites.add(watchId);

        }

        renderWomenWatches();

    });


    // ========================================================
    // 02.14 - OPEN WATCH DETAILS
    // فتح تفاصيل الساعة
    // ========================================================

    function openWomenWatchDetails(watchId) {

        const watch = womenWatches.find(item =>
            item.id === watchId
        );

        if (!watch) return;


        // صورة الساعة

        womenModalImage.style.backgroundImage =
            `url("${watch.image}")`;


        // اسم الساعة

        womenModalName.textContent = watch.name;


        // وصف الساعة

        womenModalDescription.textContent =
            watch.description;


        // رقم الموديل

        womenModalModel.textContent =
            `MODEL NO. RT-W${String(watch.id).padStart(2, "0")}`;


        // فتح النافذة

        womenModal.classList.add("active");

        womenModal.setAttribute("aria-hidden", "false");

    }


    // الضغط على تفاصيل الساعة

    womenGrid.addEventListener("click", event => {

        const detailsButton = event.target.closest(
            "[data-women-details]"
        );

        if (!detailsButton) return;

        const watchId = Number(
            detailsButton.dataset.womenDetails
        );

        openWomenWatchDetails(watchId);

    });


    // دعم لوحة المفاتيح

    womenGrid.addEventListener("keydown", event => {

        const detailsButton = event.target.closest(
            "[data-women-details]"
        );

        if (!detailsButton) return;

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            const watchId = Number(
                detailsButton.dataset.womenDetails
            );

            openWomenWatchDetails(watchId);

        }

    });


    // ========================================================
    // 02.15 - CLOSE WATCH MODAL
    // إغلاق نافذة التفاصيل
    // ========================================================

    function closeWomenWatchModal() {

        womenModal.classList.remove("active");

        womenModal.setAttribute("aria-hidden", "true");

    }


    // زر الإغلاق

    womenModalClose.addEventListener("click", () => {

        closeWomenWatchModal();

    });


    // الضغط خارج محتوى النافذة

    womenModal.addEventListener("click", event => {

        if (event.target === womenModal) {

            closeWomenWatchModal();

        }

    });


    // الإغلاق بزر Escape

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            womenModal.classList.contains("active")
        ) {

            closeWomenWatchModal();

        }

    });


    // ========================================================
    // 02.16 - INITIALIZE WOMEN GALLERY
    // تشغيل معرض النساء
    // ========================================================

    renderWomenWatches();

})();






// =============================================
// ROYAL TIME - WOMEN WATCH CLOCK
// تشغيل العقارب حسب الوقت الحقيقي
// =============================================

const hourHand = document.querySelector(".women-featured .hour-hand");
const minuteHand = document.querySelector(".women-featured .minute-hand");
const secondHand = document.querySelector(".women-featured .second-hand");

function updateWomenWatch() {

    if (!hourHand || !minuteHand || !secondHand) return;

    const now = new Date();

    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // حساب زاوية كل عقرب

    const secondAngle = (seconds + milliseconds / 1000) * 6;

    const minuteAngle = (minutes + seconds / 60) * 6;

    const hourAngle = (hours + minutes / 60) * 30;

    // تحريك العقارب

    hourHand.style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;

    secondHand.style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;
}

// تحديث الساعة باستمرار

updateWomenWatch();

setInterval(updateWomenWatch, 50);







/* =============================================
   ROYAL TIME
   SECTION 03 - INTERACTIVE WATCH GALLERY
============================================= */


/* =============================================
   01 - SELECT ELEMENTS
============================================= */

const galleryTrack = document.querySelector(".gallery-track-sec3");

const cards = document.querySelectorAll(".card-sec3");

const nextBtn = document.querySelector(".next-sec3");

const prevBtn = document.querySelector(".prev-sec3");

const preview = document.querySelector(".preview-sec3");

const previewImage = document.querySelector(".preview-image-sec3");

const closePreview = document.querySelector(".close-preview-sec3");


/* =============================================
   02 - CHECK ELEMENTS
============================================= */

if (
    galleryTrack &&
    cards.length > 0 &&
    nextBtn &&
    prevBtn &&
    preview &&
    previewImage &&
    closePreview
) {


    /* =============================================
       03 - GALLERY NAVIGATION
    ============================================= */

    // الانتقال إلى الصور التالية

    function showNext() {

        const firstCard = galleryTrack.firstElementChild;

        galleryTrack.appendChild(firstCard);

    }


    // الرجوع إلى الصور السابقة

    function showPrevious() {

        const lastCard = galleryTrack.lastElementChild;

        galleryTrack.prepend(lastCard);

    }


    /* =============================================
       04 - ARROW EVENTS
    ============================================= */

    nextBtn.addEventListener("click", showNext);

    prevBtn.addEventListener("click", showPrevious);


    /* =============================================
       05 - OPEN IMAGE PREVIEW
    ============================================= */

    function openPreview(image) {

        const imageSource = image.getAttribute("src");

        const imageAlt = image.getAttribute("alt");

        previewImage.src = imageSource;

        previewImage.alt = imageAlt;

        preview.classList.add("active-sec3");

        document.body.style.overflow = "hidden";

    }


    /* =============================================
       06 - CLOSE IMAGE PREVIEW
    ============================================= */

    function closeImagePreview() {

        preview.classList.remove("active-sec3");

        previewImage.src = "";

        document.body.style.overflow = "";

    }


    /* =============================================
       07 - CARD CLICK EVENT
    ============================================= */

    galleryTrack.addEventListener("click", function(event) {

        const selectedCard = event.target.closest(".card-sec3");

        if (!selectedCard) return;

        const selectedImage = selectedCard.querySelector("img");

        if (!selectedImage) return;

        openPreview(selectedImage);

    });


    /* =============================================
       08 - CLOSE BUTTON EVENT
    ============================================= */

    closePreview.addEventListener("click", closeImagePreview);


    /* =============================================
       09 - CLOSE WHEN CLICKING OUTSIDE
    ============================================= */

    preview.addEventListener("click", function(event) {

        if (event.target === preview) {

            closeImagePreview();

        }

    });


    /* =============================================
       10 - ESCAPE KEY
    ============================================= */

    document.addEventListener("keydown", function(event) {

        if (
            event.key === "Escape" &&
            preview.classList.contains("active-sec3")
        ) {

            closeImagePreview();

        }

    });


    /* =============================================
       11 - KEYBOARD NAVIGATION
    ============================================= */

    document.addEventListener("keydown", function(event) {

        if (preview.classList.contains("active-sec3")) return;

        if (event.key === "ArrowRight") {

            showNext();

        }

        if (event.key === "ArrowLeft") {

            showPrevious();

        }

    });


    /* =============================================
       12 - GALLERY INITIALIZATION
    ============================================= */

    console.log("ROYAL TIME GALLERY IS READY");

}







/* =============================================
   ROYAL TIME - SECTION 04
   CINEMATIC LEGACY ANIMATION
============================================= */

const legacySection = document.querySelector(".sec4");

const legacyTitle = document.querySelector(".legacy-title");

const legacySubtitle = document.querySelector(".legacy-subtitle");

const legacyDescription = document.querySelector(".legacy-description");

const legacyButton = document.querySelector(".legacy-btn");


// =============================================
// SPLIT TITLE INTO LETTERS
// =============================================

if (legacyTitle) {

    const originalText = legacyTitle.textContent.trim();

    legacyTitle.innerHTML = "";

    [...originalText].forEach((letter, index) => {

        const span = document.createElement("span");

        span.textContent = letter === " " ? "\u00A0" : letter;

        span.classList.add("legacy-letter");

        span.style.setProperty(
            "--letter-index",
            index
        );

        legacyTitle.appendChild(span);

    });

}


// =============================================
// INITIAL ANIMATION STATE
// =============================================

const legacyElements = [
    legacySubtitle,
    legacyTitle,
    legacyDescription,
    legacyButton
];

legacyElements.forEach(element => {

    if (element) {
        element.classList.add("legacy-hidden");
    }

});


// =============================================
// ROYAL REVEAL
// =============================================

const legacyObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            legacySubtitle?.classList.add("royal-show");

            setTimeout(() => {
                legacyTitle?.classList.add("royal-show");
            }, 400);

            setTimeout(() => {
                legacyDescription?.classList.add("royal-show");
            }, 1300);

            setTimeout(() => {
                legacyButton?.classList.add("royal-show");
            }, 1700);

            legacyObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.35
});


if (legacySection) {
    legacyObserver.observe(legacySection);
}


// =============================================
// GOLDEN LIGHT ON TITLE
// =============================================

if (legacyTitle) {

    legacyTitle.addEventListener("animationend", () => {

        legacyTitle.classList.add("golden-shine");

    });

}





/* =============================================
   ROYAL TIME - HERITAGE GALLERY
   CINEMATIC REVEAL
============================================= */

const heritageCards = document.querySelectorAll(
    ".heritage-card"
);

const heritageObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const card = entry.target;

                const index = [...heritageCards].indexOf(card);

                setTimeout(() => {

                    card.classList.add("is-visible");

                }, index * 180);

                observer.unobserve(card);

            }

        });

    },
    {
        threshold: 0.15
    }
);


heritageCards.forEach((card) => {

    heritageObserver.observe(card);

});






/* =========================================
   07 - EXCLUSIVE OFFERS
========================================= */


/* =========================================
   01 - REAL COUNTDOWN
========================================= */

// مدة العرض: 7 أيام
const offerDuration = 7 * 24 * 60 * 60 * 1000;

// مفتاح حفظ موعد انتهاء العرض
const offerStorageKey = "royalTimeOfferDeadline";

// قراءة الموعد المحفوظ
let offerDeadline = localStorage.getItem(offerStorageKey);

// لو مفيش موعد محفوظ، نبدأ العرض
if (!offerDeadline) {

    offerDeadline = Date.now() + offerDuration;

    localStorage.setItem(
        offerStorageKey,
        offerDeadline
    );

}

offerDeadline = Number(offerDeadline);


// عناصر العداد
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownLabel = document.querySelector(".countdown-label");
const countdownMessage = document.querySelector(".countdown-box p");


// إضافة صفر قبل الأرقام الأقل من 10
function formatTime(number) {
    return String(number).padStart(2, "0");
}


// تحديث العداد
function updateCountdown() {

    const currentTime = Date.now();

    const remainingTime = offerDeadline - currentTime;


    // انتهاء العرض
    if (remainingTime <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        countdownLabel.textContent = "OFFER EXPIRED";
        countdownMessage.textContent = "THIS OFFER HAS ENDED";

        clearInterval(countdownInterval);

        return;

    }


    // حساب الوقت المتبقي
    const days = Math.floor(
        remainingTime / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (remainingTime / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (remainingTime / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (remainingTime / 1000) % 60
    );


    // عرض النتائج
    daysElement.textContent = formatTime(days);

    hoursElement.textContent = formatTime(hours);

    minutesElement.textContent = formatTime(minutes);

    secondsElement.textContent = formatTime(seconds);

}



// تحديث كل ثانية
const countdownInterval = setInterval(
    updateCountdown,
    1000
);

// تشغيل العداد فور تحميل الصفحة
updateCountdown();




/* =========================================
   02 - SCROLL REVEAL ANIMATION
========================================= */

const offerElements = document.querySelectorAll(
    ".offers-header, .countdown-box, .offer-card, .offers-footer-text"
);


// مراقبة ظهور العناصر
const offerObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show-offer");

                // إيقاف المراقبة بعد ظهور العنصر
                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


// تشغيل المراقبة
offerElements.forEach(element => {

    offerObserver.observe(element);

});








// ==========================================
// ROYAL TIME - FOOTER JAVASCRIPT
// ==========================================


// 1. CURRENT YEAR

const footerYear = document.getElementById("footer-year");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


// 2. BACK TO TOP

const backToTop = document.getElementById("backToTop");

if (backToTop) {
    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });
}


// 3. FOOTER REVEAL ANIMATION

const footerElements = document.querySelectorAll(".footer-reveal");

const footerObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            footerObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


footerElements.forEach((element) => {
    footerObserver.observe(element);
});


// 4. GOLDEN LIGHT EFFECT

const footerFrame = document.querySelector(".footer-frame");

if (footerFrame) {

    footerFrame.addEventListener("mousemove", (event) => {

        const rect = footerFrame.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        footerFrame.style.background = `
            radial-gradient(
                circle at ${x}px ${y}px,
                rgba(194, 145, 60, 0.10),
                transparent 35%
            ),
            linear-gradient(
                145deg,
                #18130b,
                #050505 55%,
                #171007
            )
        `;

    });

    footerFrame.addEventListener("mouseleave", () => {

        footerFrame.style.background = `
            linear-gradient(
                145deg,
                rgba(24, 19, 11, 0.96),
                rgba(5, 5, 5, 0.98) 55%,
                rgba(23, 16, 7, 0.96)
            )
        `;

    });

}





const menIntro = document.querySelector(".men-intro");

const menObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            menIntro.classList.add("men-active");
        } else {
            menIntro.classList.remove("men-active");
        }

    });

}, {
    threshold: 0.3
});

if (menIntro) {
    menObserver.observe(menIntro);
}




const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.2
});


document.querySelectorAll(
    ".sec1-heading, .collection-card, .our-promise"
).forEach(element => {

    observer.observe(element);

});





const royalHeader = document.querySelector("header");

const royalBorder = document.createElement("div");

royalBorder.classList.add("royal-border");

royalHeader.appendChild(royalBorder);














// ======================================
// ROYAL TIME - WELCOME CONTROLLER
// ======================================

const welcomeScreen = document.getElementById("royalWelcome");

const enterButton = document.getElementById("enterRoyal");

// Prevent scrolling while welcome screen is open
document.body.style.overflow = "hidden";

// ENTER WEBSITE

enterButton.addEventListener("click", () => {

    welcomeScreen.classList.add("leaving");

    setTimeout(() => {

        welcomeScreen.remove();

        document.body.style.overflow = "";

    }, 1300);

});
