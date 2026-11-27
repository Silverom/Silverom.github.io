// Нужен для бургер меню в мобильной версии
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('is-active');
        });
    }
});
// Нужен для работы формы поиска
const searchForm = document.querySelector('.search-form');
const searchInput = document.getElementById('search-input');
const searchReset = document.getElementById('search-reset');
const searchResult = document.getElementById('search-result');
const mainContent = document.querySelector('main');

function clearHighlights() {
    const highlights = document.querySelectorAll('mark.search-highlight');
    highlights.forEach(mark => {
        const parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
    });
    if (searchReset) searchReset.classList.remove('search-reset-btn--visible');
    if (searchResult) searchResult.textContent = '';
}

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(node, regex) {
    if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        if (regex.test(text)) {
            const span = document.createElement('span');
            span.innerHTML = text.replace(regex, match => `<mark class="search-highlight">${match}</mark>`);
            node.parentNode.replaceChild(span, node);
            return true;
        }
        return false;
    }
    if (node.nodeType === Node.ELEMENT_NODE && !['SCRIPT', 'STYLE', 'MARK', 'CODE', 'PRE'].includes(node.tagName)) {
        let found = false;
        const children = Array.from(node.childNodes);
        children.forEach(child => {
            if (highlightText(child, regex)) found = true;
        });
        return found;
    }
    return false;
}

if (searchForm && mainContent) {
    searchForm.addEventListener('submit', function(event) {
        event.preventDefault();
        clearHighlights();
        const query = searchInput.value.trim();
        if (!query) return;
        const regex = new RegExp(escapeRegExp(query), 'gi');
        const found = highlightText(mainContent, regex);
        if (found) {
            const firstMark = document.querySelector('mark.search-highlight');
            if (firstMark) {
                firstMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            const count = document.querySelectorAll('mark.search-highlight').length;
            if (searchResult) searchResult.textContent = `Найдено: ${count}`;
            if (searchReset) searchReset.classList.add('search-reset-btn--visible');
        } else {
            if (searchResult) searchResult.textContent = 'Ничего не найдено';
        }
    });

    if (searchReset) {
        searchReset.addEventListener('click', function() {
            searchInput.value = '';
            clearHighlights();
        });
    }
}