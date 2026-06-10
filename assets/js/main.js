/*
  焕新官网通用脚本
  作用：
  1. 顶部导航滚动变白
  2. 手机端菜单展开/收起
  3. 页面内锚点平滑滚动
  4. 返回顶部按钮显示/隐藏
  5. 滚动进入视口时添加轻微动画
*/

(function () {
  const nav = document.querySelector('[data-nav]');
  const menuButton = document.querySelector('[data-menu-button]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  const backTopButton = document.querySelector('[data-back-top]');
  const revealItems = document.querySelectorAll('[data-reveal]');

  function updateNavState() {
    if (!nav) return;
    if (window.scrollY > 12) {
      nav.classList.add('bg-white/95', 'shadow-sm', 'backdrop-blur');
      nav.classList.remove('bg-transparent');
    } else {
      nav.classList.remove('bg-white/95', 'shadow-sm', 'backdrop-blur');
      nav.classList.add('bg-transparent');
    }
  }

  function updateBackTopState() {
    if (!backTopButton) return;
    if (window.scrollY > window.innerHeight) {
      backTopButton.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-3');
      backTopButton.classList.add('opacity-100', 'translate-y-0');
    } else {
      backTopButton.classList.add('opacity-0', 'pointer-events-none', 'translate-y-3');
      backTopButton.classList.remove('opacity-100', 'translate-y-0');
    }
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');
      menuButton.setAttribute('aria-expanded', String(isHidden));
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        menuButton && menuButton.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (backTopButton) {
    backTopButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-6');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealItems.forEach(function (item) {
      item.classList.add('opacity-0', 'translate-y-6', 'transition-all', 'duration-700');
      observer.observe(item);
    });
  }

  updateNavState();
  updateBackTopState();
  window.addEventListener('scroll', function () {
    updateNavState();
    updateBackTopState();
  }, { passive: true });
})();
