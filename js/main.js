// ===================================
// DOM要素の取得
// ===================================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');
const contactForm = document.getElementById('contact-form');
const fadeElements = document.querySelectorAll('.fade-in');

// ===================================
// ハンバーガーメニューのトグル
// ===================================
navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  navToggle.classList.toggle('active');
});

// ナビゲーションリンクをクリックしたらメニューを閉じる
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  });
});

// ===================================
// スムーズスクロール
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ===================================
// スクロールアニメーション（フェードイン）
// ===================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

fadeElements.forEach(element => {
  observer.observe(element);
});

// ===================================
// スクロールトップボタン
// ===================================
window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ===================================
// フォーム送信処理
// ===================================
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  // フォームデータの取得
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);

  // 実際の実装では、ここでサーバーにデータを送信します
  console.log('フォーム送信:', data);

  // 送信成功のフィードバック（実際の実装では適切な処理を行ってください）
  alert('お問い合わせありがとうございます！\n担当者より折り返しご連絡させていただきます。');

  // フォームをリセット
  contactForm.reset();
});

// ===================================
// ヘッダーのスクロール効果
// ===================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
  }

  lastScroll = currentScroll;
});

// ===================================
// 料金プランカードのインタラクション強化
// ===================================
const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px) scale(1.02)';
  });

  card.addEventListener('mouseleave', () => {
    if (card.classList.contains('pricing-card-featured')) {
      card.style.transform = 'scale(1.05)';
    } else {
      card.style.transform = 'translateY(0) scale(1)';
    }
  });
});

// ===================================
// ヒーローセクションのパララックス効果
// ===================================
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroBackground = document.querySelector('.hero-background');

  if (heroBackground && scrolled < window.innerHeight) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// ===================================
// ナビゲーションリンクのアクティブ状態
// ===================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
});

// ===================================
// ページ読み込み時のアニメーション
// ===================================
window.addEventListener('load', () => {
  // ヒーロー要素を即座に表示
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.classList.add('visible');
  }

  // ボディにロード完了クラスを追加
  document.body.classList.add('loaded');
});

// ===================================
// コンソールにカスタムメッセージ
// ===================================
console.log('%c平泉世界遺産ジャズフェスティバル', 'font-size: 20px; font-weight: bold; color: #FF8C42;');
console.log('%c世界遺産平泉で響く究極のジャズ体験', 'font-size: 12px; color: #666;');
console.log('%c2024年8月10日・11日 開催', 'font-size: 12px; color: #F4C430; font-weight: bold;');
