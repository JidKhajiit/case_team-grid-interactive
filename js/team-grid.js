(function () {
  const memberCards = document.querySelector('.js-collaborators');
  const allMembersFilters = document.querySelector('.js-team-filters');
  const sortListLink = document.querySelector('.js-nav-link-sort');
  const sortLabel = document.querySelector('.sort-label');
  const selectOptions = () => document.querySelectorAll('.js-select-options');
  const sortListOptions = document.querySelector('.js-nav-select');
  const openAllMembersCard = document.querySelector('.js-nav-link-open-all');
  const closeAllMembersCard = document.querySelector('.js-nav-link-close-all');
  const getAllMembers = () => document.querySelectorAll('.js-collaborator');
  const getArrayFromNodeList = (nodeList) => Array.prototype.slice.call(nodeList);

  const checkClickArea = (event) => {
    if (!sortListLink) return;
    if (sortListLink.contains(event.target)) {
      event.preventDefault();
      sortListOptions.classList.remove('hidden-nav');
    } else {
      sortListOptions.classList.add('hidden-nav');
    }
  };

  const closeMemberCard = (event) => {
    event.stopPropagation();
    const currentTarget = event.currentTarget.closest('.js-collaborator');
    currentTarget.classList.remove('active-card');
    const array = Array.from(getAllMembers()).map((item) => item.classList.contains('active-card'));
    if (!array.includes(true)) closeAllMembersCard?.classList.add('_underline');
    if (array.includes(false)) openAllMembersCard?.classList.remove('_underline');
  };

  const filterCardsOfMembers = (arg) => {
    getAllMembers().forEach((item) => {
      if (item.getAttribute('data-filter') === arg) {
        item.classList.remove('_hidden');
        setTimeout(() => {
          item.classList.remove('hidden-slow');
          item.classList.add('slow-show');
        }, 10);
      }
    });
  };

  const removeStylesInCardOfMember = () => {
    getAllMembers().forEach((item) => {
      item.classList.remove('_hidden');
      setTimeout(() => {
        item.classList.remove('hidden-slow');
        item.classList.add('slow-show');
      }, 10);
    });
  };

  const removeActiveLinkStyle = (selector, removedClassName) => {
    document.querySelectorAll(selector).forEach((item) => item.classList.remove(removedClassName));
  };

  const updateMembersCard = (array) => {
    memberCards.innerHTML = '';
    array.forEach((node) => memberCards.appendChild(node));
  };

  const sortByProps = (prop1, prop2) => {
    let arr = getArrayFromNodeList(prop1);
    if (prop2 === 'data-papers') {
      arr.sort((a, b) => Number(b.getAttribute(prop2)) - Number(a.getAttribute(prop2)));
    } else {
      arr.sort((a, b) => (a.getAttribute(prop2) || '').localeCompare(b.getAttribute(prop2) || ''));
    }
    arr.forEach((item) => item.classList.add('slow-show'));
    updateMembersCard(arr);
  };

  document.addEventListener('click', checkClickArea);

  if (memberCards) {
    memberCards.onclick = (event) => {
      const currentTarget = event.target.closest('.js-collaborator');
      if (!currentTarget || event.target.closest('.js-collaborator-close')) return;
      currentTarget.classList.add('active-card');
      const close = currentTarget.querySelector('.js-collaborator-close');
      close.onclick = closeMemberCard;
      const array = Array.from(getAllMembers()).map((item) => item.classList.contains('active-card'));
      if (!array.includes(false)) openAllMembersCard?.classList.add('_underline');
      if (array.includes(true)) closeAllMembersCard?.classList.remove('_underline');
    };
  }

  if (allMembersFilters) {
    let timeOut;
    allMembersFilters.onclick = (event) => {
      clearTimeout(timeOut);
      event.preventDefault();
      const currentFilter = event.target.closest('.js-team-filter');
      if (!currentFilter) return;
      const cardAttribute = currentFilter.getAttribute('data-filter-link');
      removeActiveLinkStyle('.js-team-filter', 'active-link');
      removeActiveLinkStyle('.js-collaborator', 'active-card');
      closeAllMembersCard?.classList.add('_underline');
      getAllMembers().forEach((item) => {
        item.classList.remove('slow-show');
        item.classList.add('_hidden', 'hidden-slow');
      });
      currentFilter.classList.add('active-link');
      timeOut = setTimeout(() => {
        if (cardAttribute === 'all') removeStylesInCardOfMember();
        else filterCardsOfMembers(cardAttribute);
      }, 10);
    };
  }

  if (openAllMembersCard) {
    openAllMembersCard.onclick = (event) => {
      event.preventDefault();
      getAllMembers().forEach((item) => {
        item.classList.add('active-card');
        item.querySelector('.js-collaborator-close').onclick = closeMemberCard;
      });
      openAllMembersCard.classList.add('_underline');
      closeAllMembersCard.classList.remove('_underline');
    };
  }

  if (sortListOptions) {
    sortListOptions.onclick = (event) => {
      event.preventDefault();
      const currentTarget = event.target.closest('.js-select-options');
      if (!currentTarget) return;
      selectOptions().forEach((item) => item.classList.add('subjects-block__nav-link'));
      currentTarget.classList.remove('subjects-block__nav-link');
      sortLabel.textContent = currentTarget.getAttribute('label-sort');
      sortByProps(getAllMembers(), currentTarget.getAttribute('data-sort-link'));
      sortListOptions.classList.add('hidden-nav');
    };
  }

  if (closeAllMembersCard) {
    closeAllMembersCard.onclick = (event) => {
      event.preventDefault();
      getAllMembers().forEach((item) => item.classList.remove('active-card'));
      closeAllMembersCard.classList.add('_underline');
      openAllMembersCard.classList.remove('_underline');
    };
  }

  document.querySelectorAll('.js-collaborator-close').forEach((btn) => {
    btn.addEventListener('mouseenter', () => btn.classList.add('hover'));
    btn.addEventListener('mouseleave', () => btn.classList.remove('hover'));
  });
})();
