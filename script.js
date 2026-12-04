// 轮播图功能
let currentSlide = 0;
let autoPlayInterval;

function showSlide(index) {
    const carouselItems = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');
    
    if (carouselItems.length === 0) return;
    
    if (index < 0) index = carouselItems.length - 1;
    if (index >= carouselItems.length) index = 0;
    
    currentSlide = index;
    const track = document.querySelector('.carousel-track');
    if (track) {
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
}

function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 2000);
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

document.addEventListener('DOMContentLoaded', function () {
    console.log('非遗IP工坊 — 所有功能已加载');

    // 轮播图初始化
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        showSlide(0);
        startAutoPlay();
        
        // 鼠标悬停时停止自动播放
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }

    // IP介绍页图片切换
    const smallImgs = document.querySelectorAll('.ip-small-img');
    const bigImg = document.querySelector('.ip-big-img');
    if (smallImgs && bigImg) {
        smallImgs.forEach(img => {
            img.addEventListener('click', () => {
                // 使用data-big-src属性加载高清大图，避免小图被放大后模糊
                const bigSrc = img.getAttribute('data-big-src') || img.src;
                bigImg.src = bigSrc;
            });
        });
    }

    // 文创商城分类切换
    const categoryBtns = document.querySelectorAll('.category-btn');
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // 加入购物车提示
   

    // 联系表单提交
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('留言提交成功！我们会尽快与您联系。');
            contactForm.reset();
        });
    }
});