(() => {
  'use strict';

  const USER = 'MrJuaumBR';
  const section = document.getElementById('github-projects');
  const profileContainer = document.getElementById('github-profile');
  const reposContainer = document.getElementById('github-repos');
  const loadingStatus = document.getElementById('github-loading');
  const fallbackLink = document.getElementById('github-fallback');
  const retryButton = document.getElementById('github-retry');
  const perPageSelect = document.getElementById('perPageSelect');
  const previousButton = document.getElementById('prevPage');
  const nextButton = document.getElementById('nextPage');
  const pageInfo = document.getElementById('pageInfo');

  if (!section || !profileContainer || !reposContainer) return;

  const languageColors = {
    JavaScript: '#f1e05a', Python: '#3572A5', HTML: '#e34c26',
    CSS: '#563d7c', Luau: '#00a2ff', Lua: '#000080'
  };
  const allowedPerPage = new Set([5, 10, 15, 20, 25, 30]);
  let repositories = [];
  let page = 1;
  let perPage = allowedPerPage.has(Number(perPageSelect?.value))
    ? Number(perPageSelect.value)
    : 10;
  let requestController = null;
  let requestTimer = 0;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = String(text);
    return node;
  }

  function safeHttpsUrl(value, allowedHosts) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && allowedHosts.includes(url.hostname)
        ? url.href
        : null;
    } catch {
      return null;
    }
  }

  function formatCount(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0
      ? new Intl.NumberFormat(document.documentElement.lang || undefined).format(number)
      : '—';
  }

  function formatDate(value) {
    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? 'Date unavailable'
      : new Intl.DateTimeFormat(document.documentElement.lang || undefined, { dateStyle: 'medium' }).format(date);
  }

  function makeSkeletons() {
    const profile = element('div', 'github-profile-skeleton');
    profile.setAttribute('aria-hidden', 'true');
    profile.append(element('span', 'ug-skeleton ug-skeleton-avatar'));
    const copy = element('div', 'github-profile-skeleton-copy');
    copy.append(
      element('span', 'ug-skeleton ug-skeleton-line'),
      element('span', 'ug-skeleton ug-skeleton-line is-short'),
      element('span', 'ug-skeleton ug-skeleton-line')
    );
    profile.append(copy);
    profileContainer.replaceChildren(profile);

    const cards = Array.from({ length: 3 }, () => {
      const card = element('div', 'ug-skeleton ug-skeleton-card github-repo-skeleton');
      card.setAttribute('aria-hidden', 'true');
      card.append(
        element('span', 'ug-skeleton ug-skeleton-line'),
        element('span', 'ug-skeleton ug-skeleton-line is-short'),
        element('span', 'ug-skeleton ug-skeleton-line')
      );
      return card;
    });
    reposContainer.replaceChildren(...cards);
  }

  function setBusy(busy) {
    section.setAttribute('aria-busy', String(busy));
    profileContainer.setAttribute('aria-busy', String(busy));
    reposContainer.setAttribute('aria-busy', String(busy));
    if (perPageSelect) perPageSelect.disabled = busy || repositories.length === 0;
  }

  function updatePagination() {
    const pages = Math.max(1, Math.ceil(repositories.length / perPage));
    if (pageInfo) pageInfo.textContent = `${page} / ${pages}`;
    if (previousButton) previousButton.disabled = page <= 1 || repositories.length === 0;
    if (nextButton) nextButton.disabled = page >= pages || repositories.length === 0;
  }

  function renderProfile(profile) {
    profileContainer.replaceChildren();
    const avatarUrl = safeHttpsUrl(profile.avatar_url, ['avatars.githubusercontent.com']);
    if (avatarUrl) {
      const avatar = element('img', 'github-avatar');
      avatar.src = avatarUrl;
      avatar.alt = `${profile.login} GitHub avatar`;
      avatar.width = 80;
      avatar.height = 80;
      avatar.loading = 'lazy';
      avatar.decoding = 'async';
      profileContainer.append(avatar);

      const favicon = document.querySelector('link[rel="icon"]');
      const appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
      if (favicon) favicon.href = avatarUrl;
      if (appleIcon) appleIcon.href = avatarUrl;
    }

    const info = element('div', 'github-info');
    info.append(element('h3', '', profile.name || profile.login));
    if (profile.bio) info.append(element('p', '', profile.bio));

    const summary = element('p', 'github-profile-stats');
    summary.textContent = `${formatCount(profile.followers)} followers · ${formatCount(profile.following)} following · ${formatCount(profile.public_repos)} public repositories`;
    info.append(summary);

    const profileUrl = safeHttpsUrl(profile.html_url, ['github.com']);
    if (profileUrl) {
      const link = element('a', 'btn-outline', `View ${profile.login} on GitHub`);
      link.href = profileUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      info.append(link);
    }
    profileContainer.append(info);
  }

  function addStat(parent, iconName, text, color) {
    const item = element('span', 'repo-stat');
    const icon = element('i', `fas ${iconName}`);
    icon.setAttribute('aria-hidden', 'true');
    if (color) icon.style.setProperty('--repo-language-color', color);
    item.append(icon, document.createTextNode(` ${text}`));
    parent.append(item);
  }

  function renderRepositories() {
    reposContainer.replaceChildren();
    reposContainer.classList.toggle('large-cards', perPage <= 10);

    if (!repositories.length) {
      const emptyState = element('p', 'github-empty-state', 'No public repositories found.');
      emptyState.setAttribute('role', 'listitem');
      reposContainer.append(emptyState);
      updatePagination();
      return;
    }

    const start = (page - 1) * perPage;
    const current = repositories.slice(start, start + perPage);
    current.forEach((repo) => {
      const card = element('article', 'repo-card');
      card.setAttribute('role', 'listitem');
      const heading = element('h3');
      const url = safeHttpsUrl(repo.html_url, ['github.com']);
      if (url) {
        const link = element('a', '', repo.name || 'Untitled repository');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        heading.append(link);
      } else {
        heading.textContent = repo.name || 'Untitled repository';
      }
      card.append(heading);
      if (repo.description) card.append(element('p', '', repo.description));

      const stats = element('div', 'repo-stats');
      if (repo.language) {
        const language = String(repo.language);
        addStat(stats, 'fa-circle', language, languageColors[language] || 'var(--color-text-muted)');
      }
      addStat(stats, 'fa-star', formatCount(repo.stargazers_count));
      addStat(stats, 'fa-code-fork', formatCount(repo.forks_count));
      addStat(stats, 'fa-calendar-alt', formatDate(repo.updated_at));
      card.append(stats);
      reposContainer.append(card);
    });
    updatePagination();
  }

  function goToPage(nextPage) {
    const pageCount = Math.max(1, Math.ceil(repositories.length / perPage));
    if (!Number.isInteger(nextPage) || nextPage < 1 || nextPage > pageCount) return;
    page = nextPage;
    renderRepositories();
  }

  if (perPageSelect) {
    perPageSelect.addEventListener('change', () => {
      const selected = Number(perPageSelect.value);
      if (!allowedPerPage.has(selected)) {
        perPageSelect.value = String(perPage);
        return;
      }
      perPage = selected;
      page = 1;
      renderRepositories();
    });
  }
  previousButton?.addEventListener('click', () => goToPage(page - 1));
  nextButton?.addEventListener('click', () => goToPage(page + 1));

  async function requestJson(url, signal) {
    const response = await fetch(url, {
      signal,
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error(`GitHub request failed (${response.status})`);
    return response.json();
  }

  async function load() {
    requestController?.abort();
    window.clearTimeout(requestTimer);
    requestController = new AbortController();
    const controller = requestController;
    requestTimer = window.setTimeout(() => controller.abort(), 15000);

    setBusy(true);
    makeSkeletons();
    if (loadingStatus) {
      loadingStatus.hidden = false;
      loadingStatus.textContent = 'Loading GitHub profile and repositories…';
    }
    if (retryButton) retryButton.hidden = true;

    try {
      const base = `https://api.github.com/users/${encodeURIComponent(USER)}`;
      const [profile, repos] = await Promise.all([
        requestJson(base, controller.signal),
        requestJson(`${base}/repos?sort=updated&per_page=100`, controller.signal)
      ]);
      if (!profile || typeof profile.login !== 'string' || !Array.isArray(repos) || repos.some((repo) => !repo || typeof repo !== 'object')) {
        throw new Error('Unexpected GitHub response');
      }
      repositories = repos;
      page = 1;
      renderProfile(profile);
      renderRepositories();
      if (fallbackLink) fallbackLink.hidden = true;
      if (loadingStatus) {
        loadingStatus.hidden = false;
        loadingStatus.textContent = `Loaded ${formatCount(repositories.length)} public repositories.`;
      }
    } catch (error) {
      repositories = [];
      profileContainer.replaceChildren(element('p', 'github-error', 'GitHub profile details are temporarily unavailable.'));
      const errorState = element('p', 'github-error', 'Could not load GitHub projects. Use the profile link or retry.');
      errorState.setAttribute('role', 'listitem');
      reposContainer.replaceChildren(errorState);
      if (loadingStatus) {
        loadingStatus.hidden = false;
        loadingStatus.textContent = 'GitHub data could not be loaded.';
      }
      if (fallbackLink) fallbackLink.hidden = false;
      if (retryButton) retryButton.hidden = false;
      console.warn('GitHub data request failed:', error);
      updatePagination();
    } finally {
      window.clearTimeout(requestTimer);
      if (requestController === controller) requestController = null;
      setBusy(false);
    }
  }

  retryButton?.addEventListener('click', load);
  load();
})();
