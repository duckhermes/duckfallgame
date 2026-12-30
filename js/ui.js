// Drawing and input. Everything typed or loaded is escaped before it reaches the page.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&', '<': '<', '>': '>', '"': '"', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s), app = $('#app');
let S = null, U = { screen: 'title', tab: 'here', sheet: null, back: [], open: {}, apt: null, setup: defaultSetup(), draft: null, note: '', edit: false, find: '', slots: {}, seg: {} };
