// Page views. Each export renders one route into the page element and wires its controls.

import {
  AGE_GROUPS,
  FACTS,
  GDP_SERIES,
  HEADLINE,
  POPULATION_SERIES,
  PROVINCES,
  SECTORS_2024,
  SOURCES,
  TRADE_SERIES,
  VITAL_SERIES,
} from './data.js';
import { barChart, donutChart, groupedBars, lineChart } from './charts.js';

function kpiCards() {
  return HEADLINE.map(
    (item) => `
    <article class="kpi-card ${item.tone}">
      <p class="kpi-label">${item.label}</p>
      <p class="kpi-value">${item.value} <span class="kpi-unit">${item.unit}</span></p>
      <p class="kpi-note">${item.note}</p>
      <p class="source-line">${item.source}, ${item.year}</p>
    </article>`,
  ).join('');
}

function sourceNote(text) {
  return `<p class="chart-caption">${text}</p>`;
}

export function overviewView(page) {
  page.innerHTML = `
    <h1>China at a glance</h1>
    <p class="lede">China is home to about 1.41 billion people and produced 134.9 trillion yuan of
    goods and services in 2024. The headline figures below open the story; the linked sections
    chart how each one has moved.</p>
    <section class="kpi-grid">${kpiCards()}</section>

    <section class="panel">
      <div class="panel-head">
        <h2>Population, 2015-2024</h2>
        <p>Million people at each year-end</p>
      </div>
      <div class="chart-box"><canvas class="chart" id="ov-population"></canvas></div>
      ${sourceNote(`Source: ${SOURCES.nbs}. The population peaked in 2021 and has eased since.`)}
    </section>

    <section class="link-cards">
      <a class="link-card" href="#/population">
        <h3>Population</h3>
        <p>Births, deaths and the age structure behind the headline total.</p>
      </a>
      <a class="link-card" href="#/economy">
        <h3>Economy</h3>
        <p>GDP by year and sector, plus the goods trade balance.</p>
      </a>
      <a class="link-card" href="#/regions">
        <h3>Provinces</h3>
        <p>All 31 provincial-level regions ranked by output, searchable by name.</p>
      </a>
      <a class="link-card" href="#/trends">
        <h3>Trends</h3>
        <p>Longer runs of the key series with a metric switcher.</p>
      </a>
    </section>`;

  lineChart(page.querySelector('#ov-population'), POPULATION_SERIES.map((p) => ({ label: p.year, value: p.value })), {
    yMin: 1350,
    yFormat: (v) => String(Math.round(v)),
    valueFormat: (v) => `${v.toFixed(1)}m`,
    color: '#b23a2e',
  });
}

export function populationView(page) {
  page.innerHTML = `
    <h1>Population</h1>
    <p class="lede">China counted 1,408.3 million people at the end of 2024. Births recovered
    slightly to 9.54 million while deaths stood at 10.93 million, so the total fell for a
    third year in a row.</p>

    <section class="panel">
      <div class="panel-head">
        <h2>Births and deaths</h2>
        <p>Million people per year</p>
      </div>
      <div class="chart-box"><canvas class="chart" id="pop-vital"></canvas></div>
      ${sourceNote(`Source: ${SOURCES.nbs}, annual population sample surveys.`)}
    </section>

    <div class="two-col">
      <section class="panel">
        <h2>Age structure, 2020 census</h2>
        <div class="chart-box"><canvas class="chart" id="pop-age"></canvas></div>
        ${sourceNote(`Source: ${SOURCES.census}. Shares of the total population.`)}
      </section>
      <section class="panel">
        <h2>What the numbers say</h2>
        <div class="fact-grid">
          <div class="fact">
            <strong>67.0% urban</strong>
            <span>943.5 million people lived in urban areas in 2024, up from 64.7% in 2020.</span>
          </div>
          <div class="fact">
            <strong>18.7% aged 60+</strong>
            <span>The 2020 census counted 264 million people aged 60 or over.</span>
          </div>
          <div class="fact">
            <strong>78.6 years</strong>
            <span>Life expectancy at birth in 2023, among the highest in the developing world.</span>
          </div>
          <div class="fact">
            <strong>9.54m births</strong>
            <span>Births rose in 2024 for the first time since 2016, helped by the dragon year.</span>
          </div>
        </div>
        ${sourceNote(`Sources: ${SOURCES.nbs}; ${SOURCES.census}.`)}
      </section>
    </div>`;

  groupedBars(
    page.querySelector('#pop-vital'),
    VITAL_SERIES.map((v) => ({ label: v.year, births: v.births, deaths: v.deaths })),
    [
      { key: 'births', name: 'Births', color: '#14635d' },
      { key: 'deaths', name: 'Deaths', color: '#b23a2e' },
    ],
    { yFormat: (v) => v.toFixed(0) },
  );

  donutChart(
    page.querySelector('#pop-age'),
    AGE_GROUPS.map((g) => ({ name: g.group, value: g.share })),
    { centerTop: '2020', centerBottom: 'census' },
  );
}

export function economyView(page) {
  page.innerHTML = `
    <h1>Economy</h1>
    <p class="lede">Output reached 134.9 trillion yuan in 2024, growing 5.0% in real terms.
    Services now produce well over half of GDP, and goods exports set another record.</p>

    <section class="panel">
      <div class="panel-head">
        <h2>GDP by year</h2>
        <p>Trillion yuan, current prices</p>
      </div>
      <div class="controls" role="group" aria-label="GDP metric">
        <label>Show:</label>
        <button class="chip on" data-metric="gdp" type="button">GDP level</button>
        <button class="chip" data-metric="growth" type="button">Growth rate</button>
      </div>
      <div class="chart-box"><canvas class="chart" id="eco-gdp"></canvas></div>
      ${sourceNote(`Source: ${SOURCES.nbs}. Growth is the real (inflation-adjusted) rate.`)}
    </section>

    <div class="two-col">
      <section class="panel">
        <h2>Output by sector, 2024</h2>
        <div class="chart-box"><canvas class="chart" id="eco-sectors"></canvas></div>
        ${sourceNote(`Source: ${SOURCES.nbs}. Shares of GDP by value added.`)}
      </section>
      <section class="panel">
        <h2>Goods trade</h2>
        <div class="chart-box"><canvas class="chart" id="eco-trade"></canvas></div>
        ${sourceNote(`Source: ${SOURCES.customs}. Exports minus imports left a 7.1 trillion yuan surplus in 2024.`)}
      </section>
    </div>`;

  const gdpCanvas = page.querySelector('#eco-gdp');
  const drawGdp = (metric) => {
    if (metric === 'growth') {
      barChart(gdpCanvas, GDP_SERIES.map((g) => ({ label: g.year, value: g.growth })), {
        yFormat: (v) => `${v.toFixed(0)}%`,
        valueFormat: (v) => `${v.toFixed(1)}%`,
        showValues: true,
        color: '#c08a2d',
      });
    } else {
      barChart(gdpCanvas, GDP_SERIES.map((g) => ({ label: g.year, value: g.gdp })), {
        yFormat: (v) => String(Math.round(v)),
        valueFormat: (v) => v.toFixed(1),
        showValues: true,
        color: '#14635d',
      });
    }
  };
  drawGdp('gdp');

  page.querySelectorAll('[data-metric]').forEach((button) => {
    button.addEventListener('click', () => {
      page.querySelectorAll('[data-metric]').forEach((b) => b.classList.toggle('on', b === button));
      drawGdp(button.dataset.metric);
    });
  });

  donutChart(
    page.querySelector('#eco-sectors'),
    SECTORS_2024.map((s) => ({ name: s.name, value: s.share })),
    { centerTop: '2024', centerBottom: 'GDP' },
  );

  groupedBars(
    page.querySelector('#eco-trade'),
    TRADE_SERIES.map((t) => ({ label: t.year, exports: t.exports, imports: t.imports })),
    [
      { key: 'exports', name: 'Exports', color: '#14635d' },
      { key: 'imports', name: 'Imports', color: '#c08a2d' },
    ],
    { yFormat: (v) => String(Math.round(v)) },
  );
}

function provinceRows(list) {
  const max = Math.max(...PROVINCES.map((p) => p.gdp));
  return list
    .map(
      (p) => `<tr>
        <td><strong>${p.name}</strong></td>
        <td>${p.region}</td>
        <td class="num">${p.gdp.toFixed(2)}</td>
        <td class="num">${p.population.toFixed(1)}</td>
        <td class="num">${Math.round((p.gdp * 10000) / p.population).toLocaleString('en-US')}</td>
        <td class="bar-cell"><div class="mini-bar" style="width:${Math.max(3, (p.gdp / max) * 100).toFixed(1)}%"></div></td>
      </tr>`,
    )
    .join('');
}

export function regionsView(page) {
  page.innerHTML = `
    <h1>Provinces</h1>
    <p class="lede">Guangdong produced 14.16 trillion yuan in 2024, more than the bottom fifteen
    provincial-level regions combined. Filter by macro-region or search a name to compare.</p>

    <section class="panel">
      <div class="panel-head">
        <h2>Top 10 by GDP, 2024</h2>
        <p>Trillion yuan</p>
      </div>
      <div class="chart-box"><canvas class="chart" id="reg-top"></canvas></div>
      ${sourceNote(`Source: ${SOURCES.provinces}.`)}
    </section>

    <section class="panel">
      <h2>All provincial-level regions</h2>
      <div class="controls">
        <label for="region-filter">Region</label>
        <select id="region-filter">
          <option value="all">All regions</option>
          <option value="East">East</option>
          <option value="Central">Central</option>
          <option value="West">West</option>
          <option value="Northeast">Northeast</option>
        </select>
        <label for="region-search">Search</label>
        <input id="region-search" type="search" placeholder="e.g. Sichuan" autocomplete="off">
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>Province</th><th>Region</th>
            <th class="num">GDP 2024 (tn yuan)</th>
            <th class="num">Population (m)</th>
            <th class="num">GDP per person (yuan)</th>
            <th class="bar-cell">Scale</th>
          </tr>
        </thead>
        <tbody id="region-rows"></tbody>
      </table>
      <p class="chart-caption" id="region-count"></p>
      ${sourceNote(`GDP: ${SOURCES.provinces}. Population: ${SOURCES.nbs}, 2023. GDP per person divides the two.`)}
    </section>`;

  const top10 = [...PROVINCES].sort((a, b) => b.gdp - a.gdp).slice(0, 10);
  barChart(page.querySelector('#reg-top'), top10.map((p) => ({ label: p.name, value: p.gdp })), {
    yFormat: (v) => String(Math.round(v)),
    valueFormat: (v) => v.toFixed(1),
    showValues: true,
    color: '#b23a2e',
    height: 300,
  });

  const rowsEl = page.querySelector('#region-rows');
  const countEl = page.querySelector('#region-count');
  const filterEl = page.querySelector('#region-filter');
  const searchEl = page.querySelector('#region-search');

  const render = () => {
    const region = filterEl.value;
    const query = searchEl.value.trim().toLowerCase();
    const list = [...PROVINCES]
      .sort((a, b) => b.gdp - a.gdp)
      .filter((p) => region === 'all' || p.region === region)
      .filter((p) => !query || p.name.toLowerCase().includes(query));
    rowsEl.innerHTML = list.length
      ? provinceRows(list)
      : '<tr><td colspan="6">No province matches that search.</td></tr>';
    countEl.textContent = `Showing ${list.length} of ${PROVINCES.length} provincial-level regions.`;
  };
  filterEl.addEventListener('change', render);
  searchEl.addEventListener('input', render);
  render();
}

const TREND_SERIES = {
  population: {
    label: 'Population (million)',
    points: () => POPULATION_SERIES.map((p) => ({ label: p.year, value: p.value })),
    format: (v) => `${v.toFixed(1)}m`,
    yMin: 1350,
    color: '#b23a2e',
    note: `Source: ${SOURCES.nbs}. The total peaked in 2021 at 1,412.6 million.`,
  },
  gdp: {
    label: 'GDP (trillion yuan)',
    points: () => GDP_SERIES.map((g) => ({ label: g.year, value: g.gdp })),
    format: (v) => `${v.toFixed(1)} tn`,
    color: '#14635d',
    note: `Source: ${SOURCES.nbs}. Current prices; real growth averaged about 5% after 2020.`,
  },
  growth: {
    label: 'Real GDP growth (%)',
    points: () => GDP_SERIES.map((g) => ({ label: g.year, value: g.growth })),
    format: (v) => `${v.toFixed(1)}%`,
    color: '#c08a2d',
    note: `Source: ${SOURCES.nbs}. The 2020 dip and 2021 rebound trace the pandemic years.`,
  },
  trade: {
    label: 'Goods exports (trillion yuan)',
    points: () => TRADE_SERIES.map((t) => ({ label: t.year, value: t.exports })),
    format: (v) => `${v.toFixed(1)} tn`,
    color: '#5b6b7f',
    note: `Source: ${SOURCES.customs}. Exports rose every year in this window except 2023.`,
  },
};

export function trendsView(page) {
  page.innerHTML = `
    <h1>Trends</h1>
    <p class="lede">One chart, four stories. Switch the metric to follow the population peak,
    the economy's climb, the growth slowdown, or the export record.</p>

    <section class="panel">
      <div class="panel-head">
        <h2 id="trend-title">Population (million)</h2>
        <p>Annual series</p>
      </div>
      <div class="controls" role="group" aria-label="Trend metric">
        <label>Metric:</label>
        <button class="chip on" data-trend="population" type="button">Population</button>
        <button class="chip" data-trend="gdp" type="button">GDP</button>
        <button class="chip" data-trend="growth" type="button">Growth</button>
        <button class="chip" data-trend="trade" type="button">Exports</button>
      </div>
      <div class="chart-box"><canvas class="chart" id="trend-chart"></canvas></div>
      <p class="chart-caption" id="trend-note"></p>
    </section>

    <section class="panel">
      <h2>More numbers worth knowing</h2>
      <div class="fact-grid">
        ${FACTS.map(
          (f) => `<div class="fact"><strong>${f.title}</strong><span>${f.text}</span>
          <p class="source-line">${f.source}</p></div>`,
        ).join('')}
      </div>
    </section>`;

  const canvas = page.querySelector('#trend-chart');
  const title = page.querySelector('#trend-title');
  const note = page.querySelector('#trend-note');
  const draw = (key) => {
    const series = TREND_SERIES[key];
    title.textContent = series.label;
    note.textContent = series.note;
    lineChart(canvas, series.points(), {
      yMin: series.yMin ?? 0,
      yFormat: (v) => String(Math.round(v)),
      valueFormat: series.format,
      color: series.color,
      height: 300,
    });
  };
  draw('population');

  page.querySelectorAll('[data-trend]').forEach((button) => {
    button.addEventListener('click', () => {
      page.querySelectorAll('[data-trend]').forEach((b) => b.classList.toggle('on', b === button));
      draw(button.dataset.trend);
    });
  });
}
