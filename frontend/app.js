
const config = window.PROJECT_CONFIG;
const API_URL = window.API_URL;
const state = {
  token: localStorage.getItem('accessToken') || '',
  stats: {},
  categories: [],
  departments: [],
  records: [],
  transactions: [],
  domain: {},
  auditLogs: []
};

const routes = new Map([
  ['/dashboard', renderDashboard],
  ['/categories', () => renderEntityPage('categories')],
  ['/departments', () => renderEntityPage('departments')],
  ['/records', renderRecords],
  ['/transactions', renderTransactions],
  ['/reports', renderReports],
  ['/audit-logs', renderAuditLogs],
  ['/settings', renderSettings]
]);

for (const entity of config.entities || []) {
  routes.set(entity.route, () => renderDomainEntity(entity));
}
for (const workflow of config.workflows || []) {
  routes.set(workflow.route, () => renderWorkflowPage(workflow));
}
for (const item of config.navigationLabels || []) {
  if (!routes.has(item.to)) {
    routes.set(item.to, () => renderConfiguredNavigationPage(item));
  }
}

window.addEventListener('popstate', render);
document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-route]');
  if (!link) return;
  event.preventDefault();
  navigate(link.getAttribute('href'));
});

render();

function navigate(route) {
  history.pushState({}, '', route);
  render();
}

async function render() {
  const path = location.pathname === '/' ? (state.token ? '/dashboard' : '/login') : location.pathname;
  if (path === '/login' && !state.token) {
    return renderLogin();
  }
  if (!state.token && path !== '/login') {
    history.replaceState({}, '', '/login');
    return renderLogin();
  }
  if (state.token && path === '/login') {
    history.replaceState({}, '', '/dashboard');
    return renderDashboard();
  }
  const renderer = routes.get(path) || renderDashboard;
  await renderer();
}

function shell(content) {
  const projectTitle = titleFromSlug(config.projectName || config.displayName);
  applyTheme();
  const links = renderNavigationLinks(config.navigationLabels || []);
  const sidebarGroups = renderSidebarGroups();
  const topLinks = renderTopNavigationLinks(config.navigationLabels || []);
  const layout = config.layoutVariant || 'sidebar-ops';
  const shellClass = layout === 'topbar-analytics'
    ? 'app-shell'
    : layout === 'split-console'
      ? 'app-shell lg:grid lg:grid-cols-[320px_1fr]'
      : layout === 'sidebar-console'
        ? 'app-shell lg:grid lg:grid-cols-[280px_1fr]'
        : 'app-shell lg:grid lg:grid-cols-[260px_1fr]';
  const nav = layout === 'topbar-analytics'
    ? '<header class="topbar"><div><div class="text-xs font-semibold uppercase tracking-wide text-slate-500">' + escapeHtml(config.visualIdentity?.badge || config.category || 'Management') + '</div><h1 class="mt-1 text-xl font-bold">' + escapeHtml(projectTitle) + '</h1><p class="text-sm text-slate-600">' + escapeHtml(config.displayName) + '</p></div><nav class="topnav">' + topLinks + '</nav><button id="logout" class="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Logout</button></header>'
    : '<aside class="sidebar"><div class="text-xs font-semibold uppercase tracking-wide text-slate-500">' + escapeHtml(config.visualIdentity?.badge || config.category || 'Management') + '</div><h1 class="mt-2 text-xl font-bold">' + escapeHtml(config.displayName) + '</h1><p class="mt-1 text-sm text-slate-600">' + escapeHtml(config.theme?.sidebarTitle || config.displayName) + '</p>' + renderMiniVector() + '<nav class="mt-6 space-y-1">' + (sidebarGroups || links) + '</nav></aside>';
  const header = layout === 'topbar-analytics'
    ? ''
    : '<header class="mb-6 flex flex-wrap items-center justify-between gap-3"><div><p class="text-sm font-medium text-slate-500">' + escapeHtml(config.visualIdentity?.badge || 'Student Project Dashboard') + '</p><h2 class="text-2xl font-bold">' + escapeHtml(projectTitle) + '</h2><p class="text-sm text-slate-600">' + escapeHtml(config.visualIdentity?.heroSubtitle || config.displayName) + '</p></div><button id="logout" class="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white">Logout</button></header>';
  document.getElementById('app').innerHTML = '<div class="' + shellClass + ' layout-' + escapeHtml(layout) + '">' + nav +
    '<main class="min-h-screen p-5 lg:p-8">' + header + content + '</main></div>';
  document.getElementById('logout')?.addEventListener('click', () => {
    localStorage.removeItem('accessToken');
    state.token = '';
    navigate('/login');
  });
}

function renderNavigationLinks(items) {
  return items.map((item) => {
    const active = location.pathname === item.to ? 'active' : '';
    return '<a class="nav-link ' + active + '" href="' + item.to + '" data-route>' + escapeHtml(item.label) + '</a>';
  }).join('');
}

function renderTopNavigationLinks(items) {
  return renderNavigationLinks(items.slice(0, 7));
}

function renderSidebarGroups() {
  const groups = config.sidebarGroups || [];
  if (!groups.length) return '';
  return groups.map((group) => {
    const items = (group.items || []).filter((item) => !item.hidden).sort((a, b) => (a.order || 99) - (b.order || 99));
    const links = items.map((item) => {
      const active = location.pathname === item.route ? 'active' : '';
      return '<a class="nav-link ' + active + '" href="' + item.route + '" data-route><span class="nav-icon">' + escapeHtml(iconInitial(item.icon || item.label)) + '</span><span>' + escapeHtml(item.label) + '</span></a>';
    }).join('');
    return '<div class="nav-group"><p class="nav-group-title">' + escapeHtml(group.group || 'Navigation') + '</p>' + links + '</div>';
  }).join('');
}

function renderLogin() {
  applyTheme();
  document.getElementById('app').innerHTML = '<main class="login-shell grid min-h-screen place-items-center p-6"><section class="panel login-panel w-full max-w-md rounded-lg p-8 shadow-sm"><div class="mb-4">' + renderMiniVector() + '</div><p class="text-sm font-semibold uppercase tracking-wide text-blue-700">Demo Login</p><h1 class="mt-2 text-3xl font-bold">' + escapeHtml(config.displayName) + '</h1><p class="mt-2 text-sm text-slate-600">' + escapeHtml(config.visualIdentity?.heroSubtitle || 'Use the admin account to open the working dashboard.') + '</p><form id="loginForm" class="mt-6 space-y-4"><label class="block text-sm font-medium">Email<input aria-label="Email" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value="admin@example.com" /></label><label class="block text-sm font-medium">Password<input aria-label="Password" type="password" class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2" value="Admin@123" /></label><button class="w-full rounded-md bg-slate-950 px-4 py-2 font-semibold text-white">Sign in</button><p id="loginError" class="hidden text-sm text-red-700"></p></form></section></main>';
  document.getElementById('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    const [email, password] = event.target.querySelectorAll('input');
    try {
      const result = await api('/auth/login', { method: 'POST', body: JSON.stringify({ email: email.value, password: password.value }) });
      state.token = result.accessToken;
      localStorage.setItem('accessToken', state.token);
      navigate('/dashboard');
    } catch (error) {
      const el = document.getElementById('loginError');
      el.textContent = error.message;
      el.classList.remove('hidden');
    }
  });
}

async function renderDashboard() {
  await loadCommonData();
  const cards = config.dashboardCards.map((card) => '<article class="metric-card panel rounded-lg p-5"><p class="text-sm font-medium text-slate-500">' + escapeHtml(card.title) + '</p><p class="mt-2 text-3xl font-bold">' + escapeHtml(countFor(card.key)) + '</p><p class="mt-2 text-sm text-slate-600">' + escapeHtml(card.helper || '') + '</p></article>').join('');
  shell('<section>' + renderHero() + '<div class="section-heading"><div><h3 class="text-xl font-bold">' + escapeHtml(config.dashboardTitle || 'Dashboard Stats') + '</h3><p class="mt-1 text-sm text-slate-600">' + escapeHtml(config.dashboardIntro || 'Domain-specific project summary.') + '</p></div></div><div class="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">' + cards + '</div>' + renderInsights() + renderModules() + renderWorkflow() + '</section>');
}

async function renderEntityPage(type) {
  await loadCommonData();
  const entity = config.entityPages?.[type] || { title: type };
  const rows = state[type].map((item) => row([item.name, item.description || 'Active'])).join('');
  shell(pageHeader(entity.title, entity.createAction || 'Create') + table(['Name', 'Description'], rows));
}

async function renderDomainEntity(entity) {
  await loadCommonData();
  const page = config.entityPages?.[entity.name] || {};
  const rowsData = state.domain[entity.name] || [];
  const tableFields = (entity.fields || []).filter((field) => field.table).slice(0, 5);
  const formFields = (entity.fields || []).filter((field) => field.form);
  const rows = rowsData.map((item) => row(tableFields.map((field) => item[field.name] ?? item.payload?.[field.name] ?? ''))).join('');
  const form = '<section class="panel mb-4 rounded-lg p-5"><h4 class="font-bold">' + escapeHtml(page.createAction || actionLabel(entity)) + '</h4><div class="mt-4 grid gap-3 md:grid-cols-2">' + formFields.map((field) => '<label class="block text-sm font-medium">' + escapeHtml(field.label) + '<input disabled class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="' + escapeHtml(field.placeholder || validationHint(field)) + '" /></label>').join('') + '</div></section>';
  shell(pageHeader(page.title || entity.plural || entity.name, page.createAction || actionLabel(entity), page.intro || `Manage ${(entity.plural || entity.name).toLowerCase()} with domain-specific data.`) + form + table(tableFields.map((field) => field.label), rows, { searchPlaceholder: page.searchPlaceholder, emptyState: page.emptyState }));
}

async function renderWorkflowPage(workflow) {
  await loadCommonData();
  const steps = workflow.steps || [];
  shell(pageHeader(workflow.label, 'Start Workflow', workflow.description) + '<section class="workflow-panel panel rounded-lg p-5"><h3 class="font-bold">' + escapeHtml(workflow.label) + ' Steps</h3><div class="mt-4 grid gap-3 md:grid-cols-5">' + steps.map((step, index) => '<div class="workflow-step"><span>' + (index + 1) + '</span><p>' + escapeHtml(step) + '</p></div>').join('') + '</div></section>');
}

async function renderConfiguredNavigationPage(item) {
  await loadCommonData();
  const matchingWorkflow = (config.workflows || []).find((workflow) => workflow.route.includes(item.to) || item.to.includes(workflow.route));
  const matchingEntity = (config.entities || []).find((entity) => entity.route.includes(item.to) || item.to.includes(entity.route));
  const title = item.label || matchingWorkflow?.label || matchingEntity?.plural || 'Module';
  const intro = matchingWorkflow?.description || matchingEntity?.page?.intro || `Configured ${title.toLowerCase()} workspace for ${config.displayName}.`;
  const steps = matchingWorkflow?.steps || config.workflowSteps || ['Open module', 'Review records', 'Update status', 'Export report'];
  const panels = [
    { title: `${title} Queue`, value: String((state.records?.length || 0) + (state.transactions?.length || 0)), description: `Active ${title.toLowerCase()} items from generated seed data.` },
    { title: 'Primary Action', value: matchingWorkflow?.label || matchingEntity?.page?.createAction || `Manage ${title}`, description: `Action-ready page generated from sidebar configuration.` },
    { title: 'Report Ready', value: 'Yes', description: `${title} is included in screenshots and student documentation.` }
  ].map((panel) => '<article class="panel rounded-lg p-5"><p class="text-sm font-medium text-slate-500">' + escapeHtml(panel.title) + '</p><p class="mt-2 text-2xl font-bold">' + escapeHtml(panel.value) + '</p><p class="mt-2 text-sm text-slate-600">' + escapeHtml(panel.description) + '</p></article>').join('');
  shell(pageHeader(title, matchingWorkflow ? 'Start Workflow' : 'Open Module', intro) + '<div class="grid gap-4 md:grid-cols-3">' + panels + '</div><section class="workflow-panel panel mt-6 rounded-lg p-5"><h3 class="font-bold">' + escapeHtml(title) + ' Steps</h3><div class="mt-4 grid gap-3 md:grid-cols-5">' + steps.map((step, index) => '<div class="workflow-step"><span>' + (index + 1) + '</span><p>' + escapeHtml(step) + '</p></div>').join('') + '</div></section>');
}

async function renderRecords() {
  await loadCommonData();
  const page = config.recordPage || { title: 'Records', createAction: 'Add Record' };
  const rows = state.records.map((item) => row([item.title, item.description, item.status || 'active'])).join('');
  const headers = (page.columns || []).map((item) => item.label || item).slice(0, 3);
  shell(pageHeader(page.title, page.createAction, page.intro) + renderFormSchema() + table(headers.length ? headers : ['Name', 'Details', 'Status'], rows));
}

async function renderTransactions() {
  await loadCommonData();
  const page = config.transactionPage || { title: 'Transactions', createAction: 'Log Transaction' };
  const rows = state.transactions.map((item) => row([item.type, item.amount, item.note || 'Recorded'])).join('');
  const headers = (page.columns || []).map((item) => item.label || item).slice(0, 3);
  shell(pageHeader(page.title, page.createAction, page.intro) + renderWorkflow() + table(headers.length ? headers : ['Type', 'Amount', 'Note'], rows));
}

async function renderReports() {
  await loadCommonData();
  const reportsLabel = labelFor('/reports') || 'Reports';
  const sections = (config.reportSections || []).map((item) => '<article class="panel rounded-lg p-5"><h4 class="font-bold">' + escapeHtml(item.heading) + '</h4><p class="mt-2 text-sm text-slate-600">' + escapeHtml(item.description) + '</p></article>').join('');
  shell('<h3 class="text-xl font-bold">' + escapeHtml(reportsLabel) + '</h3><div class="mt-4 grid gap-4 md:grid-cols-2">' + sections + '</div>');
}

async function renderAuditLogs() {
  await loadCommonData();
  const rows = state.auditLogs.map((item) => row([item.action, item.entity_type || item.entityType || 'system', item.created_at || item.createdAt || 'recent'])).join('');
  shell(pageHeader('Audit Log', 'Export CSV') + table(['Action', 'Entity', 'Created'], rows));
}

function renderSettings() {
  shell(pageHeader('Settings', 'Save Settings') + '<div class="panel rounded-lg p-5 text-sm text-slate-600">Configuration-ready settings page for project customization.</div>');
}

function pageHeader(title, action, intro = '') {
  return '<div class="mb-4 flex flex-wrap items-start justify-between gap-3"><div><h3 class="text-xl font-bold">' + escapeHtml(title) + '</h3><p class="mt-1 text-sm text-slate-600">' + escapeHtml(intro || 'Manage data with search, pagination, and reports.') + '</p></div><button class="rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white">' + escapeHtml(action) + '</button></div>';
}

function table(headers, rows, options = {}) {
  const emptyCells = headers.map((_, index) => index === 0 ? (options.emptyState || config.emptyState || 'No data yet') : '-');
  return '<div class="panel overflow-hidden rounded-lg"><div class="border-b border-slate-200 p-3"><input class="w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="' + escapeHtml(options.searchPlaceholder || config.tableSearchPlaceholder || 'Search records...') + '" /></div><table class="w-full text-left text-sm"><thead class="bg-slate-100"><tr>' + headers.map((h) => '<th class="px-4 py-3 font-semibold">' + escapeHtml(h) + '</th>').join('') + '</tr></thead><tbody>' + (rows || row(emptyCells)) + '</tbody></table><div class="flex items-center justify-between border-t border-slate-200 px-4 py-3 text-sm text-slate-600"><span>Page 1 of 1</span><div class="space-x-2"><button class="rounded border px-3 py-1">Previous</button><button class="rounded border px-3 py-1">Next</button></div></div></div>';
}

function renderHero() {
  const heroStyle = config.visualIdentity?.heroStyle || 'standard-hero';
  return '<section class="hero-panel hero-' + escapeHtml(heroStyle) + ' panel mb-6 rounded-lg p-5"><div><p class="text-sm font-semibold uppercase tracking-wide text-blue-700">' + escapeHtml(config.visualIdentity?.badge || config.category || 'Major Project') + '</p><h3 class="mt-2 text-2xl font-bold">' + escapeHtml(config.visualIdentity?.heroTitle || config.displayName) + '</h3><p class="mt-2 text-sm text-slate-600">' + escapeHtml(config.visualIdentity?.heroSubtitle || '') + '</p><div class="mt-4 flex flex-wrap gap-3">' + (config.quickActions || []).map((item) => '<span class="quick-action rounded-md border border-slate-200 px-3 py-2 text-sm">' + escapeHtml(item) + '</span>').join('') + '</div></div>' + renderLargeVector() + '</section>';
}

function renderInsights() {
  const panels = (config.insightPanels || []).map((item) => '<article class="panel rounded-lg p-5"><p class="text-sm font-medium text-slate-500">' + escapeHtml(item.title) + '</p><p class="mt-2 text-2xl font-bold">' + escapeHtml(item.value) + '</p><p class="mt-2 text-sm text-slate-600">' + escapeHtml(item.description) + '</p></article>').join('');
  return '<div class="mt-4 grid gap-4 md:grid-cols-3">' + panels + '</div>';
}

function renderModules() {
  const modules = (config.domainModules || []).map((item) => '<article class="module-card panel rounded-lg p-4"><div class="module-dot tone-' + escapeHtml(item.tone || 'blue') + '"></div><h4 class="mt-3 font-bold">' + escapeHtml(item.title) + '</h4><p class="mt-2 text-sm text-slate-600">' + escapeHtml(item.description) + '</p><p class="mt-3 text-sm font-semibold">' + escapeHtml(item.metric || '12') + ' active items</p></article>').join('');
  return '<section class="mt-6"><h3 class="text-xl font-bold">Domain Modules</h3><div class="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">' + modules + '</div></section>';
}

function renderWorkflow() {
  const steps = config.workflowSteps || ['Create', 'Review', 'Approve', 'Report'];
  return '<section class="workflow-panel panel mt-6 rounded-lg p-5"><h3 class="font-bold">' + escapeHtml(config.workflowPanelTitle || 'Major Project Workflow') + '</h3><div class="mt-4 grid gap-3 md:grid-cols-5">' + steps.map((step, index) => '<div class="workflow-step"><span>' + (index + 1) + '</span><p>' + escapeHtml(step) + '</p></div>').join('') + '</div></section>';
}

function renderFormSchema() {
  const fields = config.formSchema || [];
  if (!fields.length) return '';
  return '<section class="panel mb-4 rounded-lg p-5"><h4 class="font-bold">Domain Form Fields</h4><div class="mt-4 grid gap-3 md:grid-cols-2">' + fields.map((field) => '<label class="block text-sm font-medium">' + escapeHtml(field.label) + '<input disabled class="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm" placeholder="' + escapeHtml(field.input === 'select' ? 'Dropdown field' : 'Input field') + '" /></label>').join('') + '</div></section>';
}

function actionLabel(entity) {
  if (/Book/i.test(entity.name)) return 'Add New Book';
  if (/Patient/i.test(entity.name)) return 'Register Patient';
  if (/Product/i.test(entity.name)) return 'Add Product Stock';
  if (/Member/i.test(entity.name)) return 'Register Member';
  if (/Appointment/i.test(entity.name)) return 'Book Appointment';
  return 'Add ' + (entity.name || 'Item');
}

function validationHint(field) {
  const parts = [];
  if (field.required) parts.push('required');
  if (field.unique) parts.push('unique');
  parts.push(field.type || 'string');
  return parts.join(', ');
}

function renderMiniVector() {
  return '<div class="mini-vector" aria-hidden="true">' + vectorSvg(120, 80) + '</div>';
}

function renderLargeVector() {
  return '<div class="large-vector" aria-hidden="true">' + vectorSvg(260, 180) + '</div>';
}

function vectorSvg(width, height) {
  const motifs = config.visualIdentity?.vectorMotifs || ['records', 'reports', 'users'];
  const icon = config.visualIdentity?.icon || 'dashboard';
  const style = config.visualIdentity?.vectorStyle || 'dashboard-cards';
  const title = '<title>' + escapeHtml(config.visualIdentity?.vectorTitle || motifs.join(', ')) + '</title>';
  if (style === 'library-shelves') {
    return '<svg viewBox="0 0 260 180" width="' + width + '" height="' + height + '" role="img">' + title + '<rect x="14" y="20" width="232" height="140" rx="16" fill="var(--brand-muted)"/><rect x="34" y="48" width="150" height="10" rx="5" fill="var(--brand-primary)"/><rect x="34" y="82" width="176" height="10" rx="5" fill="var(--brand-primary)"/><rect x="34" y="116" width="132" height="10" rx="5" fill="var(--brand-primary)"/><rect x="48" y="36" width="14" height="88" rx="3" fill="var(--brand-accent)"/><rect x="70" y="36" width="14" height="88" rx="3" fill="#fff"/><rect x="92" y="36" width="14" height="88" rx="3" fill="var(--brand-accent)"/><rect x="114" y="36" width="14" height="88" rx="3" fill="#fff"/><circle cx="205" cy="112" r="25" fill="var(--brand-primary)"/><text x="205" y="119" text-anchor="middle" fill="white" font-size="20" font-weight="700">BK</text></svg>';
  }
  if (style === 'clinical-cross') {
    return '<svg viewBox="0 0 260 180" width="' + width + '" height="' + height + '" role="img">' + title + '<rect x="12" y="20" width="236" height="140" rx="18" fill="var(--brand-muted)"/><rect x="48" y="50" width="54" height="54" rx="10" fill="var(--brand-primary)"/><rect x="66" y="58" width="18" height="38" rx="4" fill="#fff"/><rect x="56" y="68" width="38" height="18" rx="4" fill="#fff"/><rect x="126" y="48" width="82" height="16" rx="8" fill="var(--brand-primary)"/><rect x="126" y="78" width="104" height="12" rx="6" fill="var(--brand-accent)"/><path d="M126 118h88" stroke="var(--brand-primary)" stroke-width="8" stroke-linecap="round"/><path d="M126 136h56" stroke="var(--brand-accent)" stroke-width="8" stroke-linecap="round"/></svg>';
  }
  if (style === 'warehouse-grid') {
    return '<svg viewBox="0 0 260 180" width="' + width + '" height="' + height + '" role="img">' + title + '<rect x="10" y="18" width="240" height="144" rx="14" fill="var(--brand-muted)"/><g fill="#fff"><rect x="34" y="42" width="42" height="34" rx="6"/><rect x="86" y="42" width="42" height="34" rx="6"/><rect x="138" y="42" width="42" height="34" rx="6"/><rect x="34" y="90" width="42" height="34" rx="6"/><rect x="86" y="90" width="42" height="34" rx="6"/><rect x="138" y="90" width="42" height="34" rx="6"/></g><path d="M198 58h28v46h-28z" fill="var(--brand-primary)"/><circle cx="204" cy="112" r="7" fill="var(--brand-accent)"/><circle cx="226" cy="112" r="7" fill="var(--brand-accent)"/><path d="M46 138h118" stroke="var(--brand-primary)" stroke-width="8" stroke-linecap="round"/></svg>';
  }
  return '<svg viewBox="0 0 260 180" width="' + width + '" height="' + height + '" role="img">' + title + '<rect x="8" y="12" width="244" height="156" rx="18" fill="var(--brand-muted)"/><circle cx="62" cy="62" r="28" fill="var(--brand-primary)"/><rect x="108" y="38" width="104" height="16" rx="8" fill="var(--brand-primary)"/><rect x="108" y="70" width="84" height="12" rx="6" fill="var(--brand-accent)"/><rect x="36" y="112" width="50" height="30" rx="8" fill="white"/><rect x="104" y="112" width="50" height="30" rx="8" fill="white"/><rect x="172" y="112" width="50" height="30" rx="8" fill="white"/><text x="62" y="68" text-anchor="middle" fill="white" font-size="20" font-weight="700">' + escapeHtml(icon.slice(0, 2).toUpperCase()) + '</text></svg>';
}

function applyTheme() {
  const theme = config.themeConfig || config.theme || {};
  const colors = theme.colors || {};
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', colors.primary || '#1d4ed8');
  root.style.setProperty('--brand-accent', colors.accent || '#0ea5e9');
  root.style.setProperty('--brand-bg', colors.background || '#f8fafc');
  root.style.setProperty('--brand-surface', colors.surface || '#ffffff');
  root.style.setProperty('--brand-muted', colors.muted || '#dbeafe');
  root.style.setProperty('--brand-text', colors.text || '#0f172a');
}

function iconInitial(value) {
  const text = String(value || 'item').replace(/([a-z])([A-Z])/g, '$1 $2');
  return text.split(/\s+/).filter(Boolean).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
}

function row(values) {
  return '<tr class="border-t border-slate-100">' + values.map((v) => '<td class="px-4 py-3">' + escapeHtml(v ?? '') + '</td>').join('') + '</tr>';
}

async function loadCommonData() {
  const [categories, departments, records, transactions, auditLogs] = await Promise.all([
    api('/categories').catch(() => []),
    api('/departments').catch(() => []),
    api('/records').catch(() => []),
    api('/transactions').catch(() => []),
    api('/audit-logs').catch(() => [])
  ]);
  Object.assign(state, { categories, departments, records, transactions, auditLogs });
  await Promise.all((config.entities || []).map(async (entity) => {
    const rows = normalizeRows(await api('/domain/' + encodeURIComponent(entity.name)).catch(() => []));
    state.domain[entity.name] = rows.length ? rows : (Array.isArray(entity.seed) ? entity.seed : []);
  }));
}

function normalizeRows(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.data)) return value.data;
  return [];
}

function countFor(key) {
  if (String(key).startsWith('domain:')) {
    const entityName = String(key).slice('domain:'.length);
    return state.domain[entityName]?.length || 0;
  }
  const value = state[key];
  return Array.isArray(value) ? value.length : 0;
}

function labelFor(route) {
  return config.navigationLabels.find((item) => item.to === route)?.label;
}

async function api(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (state.token) headers.Authorization = 'Bearer ' + state.token;
  const response = await fetch(API_URL + path, { ...options, headers });
  if (!response.ok) throw new Error(await response.text() || 'Request failed');
  return response.json();
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[char]));
}

function titleFromSlug(value) {
  return String(value || '')
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}
