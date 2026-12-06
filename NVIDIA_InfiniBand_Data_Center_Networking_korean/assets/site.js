(() => {
  'use strict';
  const catalog = window.BOOK_DATA;
  const byId = id => document.getElementById(id);
  const destinations = new Map();
  const content = byId('main');
  const directory = byId('navigation');
  const contextBar = document.querySelector('.ib-context');
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--ib-context-height', contextBar.getBoundingClientRect().height + 'px');
  }).observe(contextBar);

  function element(tag, attributes = {}, ...children) {
    const item = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => item.setAttribute(key, value));
    item.append(...children.filter(child => child !== null && child !== undefined));
    return item;
  }
  function routeLink(id, title, className = '') {
    return element('a', { href: '#' + id, class: className, 'data-route': id }, title);
  }
  function numberedLink(id, number, title, className = '') {
    const link = routeLink(id, '', className);
    link.append(element('span', { class: 'ib-toc-number' }, number), ' ', element('span', { class: 'ib-toc-text' }, title));
    return link;
  }
  function chapterId(part, index) {
    return 'p' + part.number + '-ch' + String(index + 1).padStart(2, '0');
  }
  function toggleDirectory(open) {
    byId('side').dataset.open = String(open);
    byId('menu-btn').setAttribute('aria-expanded', String(open));
    byId('menu-btn').setAttribute('aria-label', open ? '목차 닫기' : '목차 열기');
    byId('nav-shade').hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) byId('side').querySelector('a').focus();
  }

  for (const part of catalog.parts) {
    const group = element('section', { class: 'ib-part-group' });
    destinations.set(part.id, { kind: 'part', part, title: part.number + '부 · ' + part.title });
    group.append(numberedLink(part.id, part.number + '부', part.title, 'ib-part-link'));
    part.chapters.forEach((chapter, index) => {
      const id = chapterId(part, index);
      const fold = element('details', { class: 'ib-chapter', id: 'fold-' + id });
      const title = (index + 1) + '장 · ' + chapter.title;
      destinations.set(id, { kind: 'chapter', part, chapter, title, chapterId: id, chapterNumber: index + 1 });
      fold.append(element('summary', {}, numberedLink(id, (index + 1) + '장', chapter.title)));
      const list = element('ol');
      chapter.sections.forEach(([heading, page], sectionIndex) => {
        const sectionId = id + '-s' + String(sectionIndex + 1).padStart(2, '0');
        destinations.set(sectionId, { kind: 'section', part, chapter, title: heading, page, chapterId: id, chapterNumber: index + 1, sectionNumber: sectionIndex + 1 });
        const label = element('span', { class: 'ib-section-link', 'aria-disabled': 'true' },
          element('span', { class: 'ib-toc-number' }, String(sectionIndex + 1).padStart(2, '0')),
          ' ', element('span', { class: 'ib-toc-text' }, heading + ' · ' + page + '쪽'));
        list.append(element('li', {}, label));
      });
      fold.append(list);
      group.append(fold);
    });
    directory.append(group);
  }

  function introduction() {
    const article = element('article', { class: 'ib-content' });
    const jacket = element('img', { src: 'assets/book-cover-spread.webp', alt: '엔비디아 인피니밴드 데이터 센터 네트워킹의 뒷표지 · 책등 · 앞표지', width: 4794, height: 3034, fetchpriority: 'high', decoding: 'async' });
    const cover = element('button', { type: 'button', class: 'ib-cover-open', 'aria-label': '책 표지 펼침면 고해상도로 확대' }, jacket);
    cover.onclick = () => {
      byId('image-dialog').dataset.kind = 'jacket';
      byId('zoom-image').src = jacket.src;
      byId('zoom-image').alt = jacket.alt;
      byId('image-dialog').showModal();
    };
    const description = element('div', {},
      element('small', {}, catalog.author + ' 지음'),
      element('h1', {}, catalog.title),
      element('p', {}, catalog.subtitle),
      cover);
    article.append(element('section', { class: 'ib-intro' }, description), element('h2', { id: 'contents' }, '전체 목차'));
    for (const part of catalog.parts) {
      const cards = element('div', { class: 'ib-chapter-grid' });
      part.chapters.forEach((chapter, index) => {
        const card = routeLink(chapterId(part, index), '', 'ib-chapter-card');
        card.append(element('small', {}, (index + 1) + '장'), element('strong', {}, chapter.title), element('small', {}, chapter.sections[0][1] + '쪽부터'));
        cards.append(card);
      });
      const heading = element('h3', {}, element('span', {}, part.number + '부'), element('a', { href: '#' + part.id }, part.title));
      article.append(element('section', { class: 'ib-catalog' }, heading, cards));
    }
    article.append(element('footer', { class: 'ib-footer' }, '© ' + catalog.author + ' · ' + catalog.title));
    return article;
  }

  function showCover(part) {
    const image = element('img', { class: 'ib-part-image', src: part.image, alt: part.number + '부 · ' + part.title, width: 1919, height: 1312, tabindex: 0, role: 'button', 'aria-label': part.number + '부 표지 확대' });
    function enlarge(target = image) {
      byId('image-dialog').dataset.kind = target === image ? 'part' : 'chapter';
      byId('zoom-image').src = target.src;
      byId('zoom-image').alt = target.alt;
      byId('image-dialog').showModal();
    }
    image.onclick = () => enlarge();
    image.onkeydown = event => {
      if (['Enter', ' '].includes(event.key)) { event.preventDefault(); enlarge(); }
    };
    const article = element('article', { class: 'ib-content' }, image);
    if (part.number === 3) {
      const continuation = element('img', { class: 'ib-part-introduction', src: 'assets/part-3-introduction.webp', alt: '3부 소개 이어보기 — 블랙웰, Scale-Up·Scale-Out 및 토큰 비용 그래프. PDF 263페이지 원본.', width: 4441, height: 3036, tabindex: 0, role: 'button', 'aria-label': '3부 소개 이어지는 펼침면 확대' });
      continuation.onclick = () => enlarge(continuation);
      continuation.onkeydown = event => {
        if (['Enter', ' '].includes(event.key)) { event.preventDefault(); enlarge(continuation); }
      };
      article.append(continuation);
    }
    return article;
  }

  function showChapterIntroduction(entry) {
    const opening = window.CHAPTER_INTRODUCTIONS[entry.chapterId];
    const label = entry.part.number + '부 ' + entry.chapterNumber + '장 ' + entry.chapter.title + ' — 장 소개 원본 펼침면';
    const image = element('img', { class: 'ib-chapter-image', src: opening.image, alt: label, width: opening.width, height: opening.height, fetchpriority: 'high' });
    const button = element('button', { class: 'ib-chapter-page', type: 'button', 'aria-label': label + ' 확대' }, image);
    button.onclick = () => {
      byId('image-dialog').dataset.kind = 'chapter';
      byId('zoom-image').src = image.src;
      byId('zoom-image').alt = label;
      byId('image-dialog').showModal();
    };
    const article = element('article', { class: 'ib-chapter-opening', 'aria-label': entry.part.number + '부 ' + entry.chapterNumber + '장 ' + entry.chapter.title + ' 원본 페이지' }, button);
    for (const page of window.CHAPTER_PAGES[entry.chapterId] || []) {
      const pageLabel = entry.part.number + '부 ' + entry.chapterNumber + '장 ' + entry.chapter.title + ' — ' + page.printed_pages.join('–') + '쪽';
      const bodyImage = element('img', { class: 'ib-chapter-body-image', src: page.image, alt: pageLabel, width: page.width, height: page.height, loading: 'lazy', decoding: 'async' });
      const pageButton = element('button', { class: 'ib-chapter-page ib-chapter-body-page', type: 'button', 'aria-label': pageLabel + ' 원본 확대' }, bodyImage);
      pageButton.onclick = () => {
        byId('image-dialog').dataset.kind = 'chapter';
        byId('zoom-image').src = bodyImage.src;
        byId('zoom-image').alt = pageLabel;
        byId('image-dialog').showModal();
      };
      article.append(pageButton);
    }
    return article;
  }

  function displayRoute() {
    let key;
    try { key = decodeURIComponent(window.location.hash.substring(1)); } catch { key = ''; }
    const destination = destinations.get(key);
    content.className = '';
    if (!destination) {
      content.replaceChildren(introduction());
      byId('breadcrumb').textContent = '책 소개 · 전체 목차';
      byId('breadcrumb').title = '책 소개 · 전체 목차';
      document.title = catalog.title;
    } else {
      const selectedTitle = destination.kind === 'section'
        ? destination.part.number + '부 / ' + destination.sectionNumber + '장 ' + destination.title
        : destination.kind === 'chapter'
          ? destination.part.number + '부 / ' + destination.chapterNumber + '장 ' + destination.chapter.title
          : destination.title;
      byId('breadcrumb').textContent = selectedTitle;
      byId('breadcrumb').title = selectedTitle;
      document.title = selectedTitle + ' | ' + catalog.title;
      if (destination.kind === 'part') {
        content.replaceChildren(showCover(destination.part));
      } else if (destination.kind === 'chapter') {
        content.className = 'ib-chapter-preview';
        content.replaceChildren(showChapterIntroduction(destination));
      } else {
        content.className = 'ib-pending';
        content.replaceChildren(element('p', {}, '작업중'));
        if (destination.kind === 'section') byId('fold-' + destination.chapterId).open = true;
      }
    }
    directory.querySelectorAll('[data-route]').forEach(link => {
      if (link.dataset.route === key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    toggleDirectory(false);
    if (key === 'contents') byId('contents').scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  byId('menu-btn').onclick = () => toggleDirectory(byId('side').dataset.open !== 'true');
  byId('nav-shade').onclick = () => toggleDirectory(false);
  byId('side').onclick = event => { if (event.target.closest('a')) toggleDirectory(false); };
  byId('zoom-close').onclick = () => byId('image-dialog').close();
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleDirectory(false);
  });
  window.addEventListener('hashchange', displayRoute);
  window.matchMedia('(max-width: 780px)').addEventListener('change', () => toggleDirectory(false));
  displayRoute();
})();

