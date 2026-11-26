// Hash router: maps #/ routes to views and keeps the nav highlight in step.

import { economyView, overviewView, populationView, regionsView, trendsView } from './views.js';

const routes = {
  '': overviewView,
  population: populationView,
  economy: economyView,
  regions: regionsView,
  trends: trendsView,
};

const page = document.querySelector('#app');
const navLinks = [...document.querySelectorAll('.main-nav a')];

function currentRoute() {
  const hash = window.location.hash.replace(/^#\//, '');
  return hash.split('/')[0];
}

function render() {
  const route = currentRoute();
  const view = routes[route] ?? overviewView;
  const active = routes[route] ? route : '';
  navLinks.forEach((link) => {
    link.classList.toggle('active', link.dataset.route === (active || 'overview'));
  });
  view(page);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => render());
render();
