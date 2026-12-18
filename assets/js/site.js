/* Small progressive-enhancement layer; no framework or build step required. */
(() => {
  'use strict';

  const header = document.querySelector('#site-header');
  const progress = document.querySelector('#scroll-progress-bar');
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileNav = document.querySelector('#mobile-nav');

  const updateScrollUI = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.width = `${Math.min(100, ratio * 100)}%`;
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (menuToggle && mobileNav) {
    let mobileNavCloseTimer;
    const setMobileNavOpen = (open) => {
      window.clearTimeout(mobileNavCloseTimer);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileNav.inert = !open;

      if (open) {
        mobileNav.hidden = false;
        window.requestAnimationFrame(() => {
          if (menuToggle.getAttribute('aria-expanded') === 'true') {
            mobileNav.classList.add('is-open');
          }
        });
        return;
      }

      mobileNav.classList.remove('is-open');
      mobileNavCloseTimer = window.setTimeout(() => {
        mobileNav.hidden = true;
      }, 260);
    };

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileNavOpen(!expanded);
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileNavOpen(false);
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMobileNavOpen(false);
        menuToggle.focus();
      }
    });
  }

  let pageNavigationStarted = false;
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const link = event.target.closest('a[href]');
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download') || link.closest('[data-no-transition]')) return;

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin) return;
    if (destination.pathname === window.location.pathname && destination.search === window.location.search && destination.hash) return;

    event.preventDefault();
    if (pageNavigationStarted) return;
    pageNavigationStarted = true;
    document.body.classList.add('is-leaving');
    window.setTimeout(() => window.location.assign(destination.href), 280);
  });
  window.addEventListener('pageshow', () => {
    pageNavigationStarted = false;
    document.body.classList.remove('is-leaving');
  });

  // Reveal effects are intentionally subtle and disabled for reduced-motion users.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealTargets = document.querySelectorAll('.info-card, .article-card, .step, .product-card, .policy-section');
    revealTargets.forEach((element) => element.classList.add('js-reveal'));
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealTargets.forEach((element) => observer.observe(element));
  }

  // Client-side filtering and pagination on the Journal page.
  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const articleGrid = document.querySelector('.library-grid');
  if (articleGrid) {
    const articleCards = Array.from(articleGrid.querySelectorAll('.article-card'));
    const pagination = document.querySelector('.library-pagination');
    const loadMoreButton = document.querySelector('#library-load-more');
    const pageSize = 6;
    let activeFilter = 'all';
    let visibleCount = pageSize;

    articleCards.sort((first, second) =>
      Number(second.dataset.publishedOrder || 0) - Number(first.dataset.publishedOrder || 0)
    );
    articleCards.forEach((article) => articleGrid.append(article));

    const renderArticles = () => {
      const filteredArticles = articleCards.filter((article) =>
        activeFilter === 'all' || article.dataset.category === activeFilter
      );
      const visibleArticles = new Set(filteredArticles.slice(0, visibleCount));

      articleCards.forEach((article) => {
        article.hidden = !visibleArticles.has(article);
      });
      if (pagination) pagination.hidden = filteredArticles.length <= visibleCount;
    };

    filters.forEach((button) => {
      button.addEventListener('click', () => {
        activeFilter = button.dataset.filter || 'all';
        visibleCount = pageSize;
        filters.forEach((item) => item.classList.toggle('is-active', item === button));
        renderArticles();
      });
    });

    if (loadMoreButton) {
      loadMoreButton.addEventListener('click', () => {
        visibleCount += pageSize;
        renderArticles();
      });
    }

    renderArticles();
  }

  // Validate form fields and clearly report whether submission is available.
  const form = document.querySelector('#enquiry-form');
  if (form) {
    const isRussian = document.documentElement.lang === 'ru';
    form.querySelectorAll('.select-field select').forEach((select) => {
      const label = form.querySelector(`label[for="${select.id}"]`);
      if (!label || select.options.length === 0) {
        console.error('Unable to enhance a form select without its label or options.');
        return;
      }

      const wrapper = document.createElement('div');
      wrapper.className = 'form-select';
      select.parentNode.insertBefore(wrapper, select);
      wrapper.append(select);

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.id = `${select.id}-trigger`;
      trigger.className = 'form-select__trigger';
      trigger.setAttribute('role', 'combobox');
      trigger.setAttribute('aria-haspopup', 'listbox');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', `${select.id}-listbox`);
      trigger.setAttribute('aria-labelledby', label.id);

      const value = document.createElement('span');
      trigger.append(value);
      label.htmlFor = trigger.id;

      const listbox = document.createElement('div');
      listbox.id = `${select.id}-listbox`;
      listbox.className = 'form-select__listbox';
      listbox.setAttribute('role', 'listbox');
      listbox.setAttribute('aria-labelledby', label.id);

      const optionElements = Array.from(select.options, (option, index) => {
        const optionElement = document.createElement('div');
        optionElement.id = `${select.id}-option-${index}`;
        optionElement.className = 'form-select__option';
        optionElement.setAttribute('role', 'option');
        optionElement.setAttribute('aria-selected', String(index === select.selectedIndex));
        optionElement.textContent = option.textContent.trim();
        if (option.disabled) optionElement.setAttribute('aria-disabled', 'true');
        listbox.append(optionElement);
        return optionElement;
      });

      select.classList.add('form-select__native');
      select.tabIndex = -1;
      select.setAttribute('aria-hidden', 'true');
      wrapper.append(trigger, listbox);

      let isOpen = false;
      let activeIndex = Math.max(select.selectedIndex, 0);

      const updateSelection = () => {
        value.textContent = select.options[select.selectedIndex].textContent.trim();
        optionElements.forEach((optionElement, index) => {
          optionElement.setAttribute('aria-selected', String(index === select.selectedIndex));
        });
      };

      const setActiveOption = (index) => {
        activeIndex = (index + optionElements.length) % optionElements.length;
        optionElements.forEach((optionElement, optionIndex) => {
          optionElement.classList.toggle('is-active', optionIndex === activeIndex);
        });
        trigger.setAttribute('aria-activedescendant', optionElements[activeIndex].id);
        optionElements[activeIndex].scrollIntoView({ block: 'nearest' });
      };

      const openListbox = () => {
        if (isOpen) return;
        isOpen = true;
        const triggerRect = trigger.getBoundingClientRect();
        const listboxHeight = listbox.getBoundingClientRect().height;
        const spaceBelow = window.innerHeight - triggerRect.bottom;
        const spaceAbove = triggerRect.top;
        wrapper.classList.toggle('opens-up', spaceBelow < listboxHeight && spaceAbove > spaceBelow);
        wrapper.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        setActiveOption(Math.max(select.selectedIndex, 0));
      };

      const closeListbox = () => {
        if (!isOpen) return;
        isOpen = false;
        wrapper.classList.remove('is-open');
        wrapper.classList.remove('opens-up');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.removeAttribute('aria-activedescendant');
        optionElements.forEach((optionElement) => optionElement.classList.remove('is-active'));
      };

      const selectOption = (index) => {
        if (select.options[index].disabled) return;
        select.selectedIndex = index;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        closeListbox();
        trigger.focus();
      };

      trigger.addEventListener('click', () => {
        if (isOpen) closeListbox();
        else openListbox();
      });
      trigger.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          if (!isOpen) openListbox();
          else setActiveOption(activeIndex + (event.key === 'ArrowDown' ? 1 : -1));
        } else if (event.key === 'Home' || event.key === 'End') {
          event.preventDefault();
          if (!isOpen) openListbox();
          setActiveOption(event.key === 'Home' ? 0 : optionElements.length - 1);
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (isOpen) selectOption(activeIndex);
          else openListbox();
        } else if (event.key === 'Escape' && isOpen) {
          event.preventDefault();
          closeListbox();
        }
      });
      trigger.addEventListener('blur', () => {
        window.setTimeout(() => {
          if (isOpen && !wrapper.contains(document.activeElement)) closeListbox();
        }, 0);
      });
      optionElements.forEach((optionElement, index) => {
        optionElement.addEventListener('pointerenter', () => setActiveOption(index));
        optionElement.addEventListener('click', () => selectOption(index));
      });
      document.addEventListener('pointerdown', (event) => {
        if (!wrapper.contains(event.target)) closeListbox();
      });
      select.addEventListener('change', updateSelection);
      form.addEventListener('reset', () => window.requestAnimationFrame(updateSelection));
      updateSelection();
    });

    const consultationGoals = Array.from(form.querySelectorAll('input[name="consultation_goals"]'));
    if (consultationGoals.length > 0) {
      const validateConsultationGoals = () => {
        const hasSelection = consultationGoals.some((input) => input.checked);
        consultationGoals[0].setCustomValidity(hasSelection
          ? ''
          : isRussian ? 'Выберите хотя бы одну тему.' : 'Select at least one topic.');
      };
      consultationGoals.forEach((input) => input.addEventListener('change', validateConsultationGoals));
      validateConsultationGoals();
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const feedback = document.querySelector('#form-feedback');
      const fileInput = form.querySelector('input[type="file"]');
      const file = fileInput && fileInput.files && fileInput.files[0];
      if (file && file.size > 10 * 1024 * 1024) {
        feedback.textContent = isRussian ? 'Файл превышает лимит 10 МБ. Выберите файл меньшего размера.' : 'The file exceeds the 10 MB limit. Please choose a smaller file.';
        return;
      }
      feedback.textContent = isRussian
        ? 'Отправка заявки пока не подключена. Ваши ответы не отправлены и не сохранены.'
        : 'Enquiry submission is not available yet. Your answers were not sent or stored.';
    });
  }
})();
