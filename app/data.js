// Published statistics for China, embedded so the site works fully offline.
// Every series names its source and unit; years are calendar years.

export const SOURCES = {
  nbs: 'National Bureau of Statistics of China (NBS)',
  census: 'NBS, Seventh National Population Census',
  customs: 'General Administration of Customs of China',
  cnnic: 'China Internet Network Information Center (CNNIC)',
  provinces: 'Provincial statistics bureaus, 2024 releases',
};

// Headline indicators shown on the overview page.
export const HEADLINE = [
  {
    label: 'Population',
    value: '1,408.3',
    unit: 'million',
    note: 'End of 2024, down 1.39 million on the year',
    source: SOURCES.nbs,
    year: 2024,
    tone: '',
  },
  {
    label: 'GDP',
    value: '134.9',
    unit: 'trillion yuan',
    note: 'Real growth of 5.0% in 2024',
    source: SOURCES.nbs,
    year: 2024,
    tone: 'teal',
  },
  {
    label: 'GDP per person',
    value: '95,749',
    unit: 'yuan',
    note: 'About 13,400 US dollars at market rates',
    source: SOURCES.nbs,
    year: 2024,
    tone: 'gold',
  },
  {
    label: 'Goods trade',
    value: '43.9',
    unit: 'trillion yuan',
    note: 'Exports 25.5 tn + imports 18.4 tn in 2024',
    source: SOURCES.customs,
    year: 2024,
    tone: '',
  },
  {
    label: 'Urban share',
    value: '67.0',
    unit: '% of population',
    note: 'Urban residents 943.5 million in 2024',
    source: SOURCES.nbs,
    year: 2024,
    tone: 'teal',
  },
  {
    label: 'Internet users',
    value: '1,108',
    unit: 'million',
    note: '78.6% of the population online, Dec 2024',
    source: SOURCES.cnnic,
    year: 2024,
    tone: 'gold',
  },
];

// Total population at each year-end, million people.
export const POPULATION_SERIES = [
  { year: 2015, value: 1383.3 },
  { year: 2016, value: 1392.3 },
  { year: 2017, value: 1400.1 },
  { year: 2018, value: 1405.4 },
  { year: 2019, value: 1410.0 },
  { year: 2020, value: 1411.8 },
  { year: 2021, value: 1412.6 },
  { year: 2022, value: 1411.8 },
  { year: 2023, value: 1409.7 },
  { year: 2024, value: 1408.3 },
];

// Births and deaths per year, million people.
export const VITAL_SERIES = [
  { year: 2019, births: 14.65, deaths: 9.98 },
  { year: 2020, births: 12.02, deaths: 9.98 },
  { year: 2021, births: 10.62, deaths: 10.14 },
  { year: 2022, births: 9.56, deaths: 10.41 },
  { year: 2023, births: 9.02, deaths: 11.10 },
  { year: 2024, births: 9.54, deaths: 10.93 },
];

// Age structure from the 2020 census, share of total population.
export const AGE_GROUPS = [
  { group: '0-14 years', share: 18.0 },
  { group: '15-59 years', share: 63.4 },
  { group: '60 years and over', share: 18.7 },
];

// GDP in trillion yuan and real growth rate, percent.
export const GDP_SERIES = [
  { year: 2015, gdp: 68.9, growth: 7.0 },
  { year: 2016, gdp: 74.6, growth: 6.8 },
  { year: 2017, gdp: 83.2, growth: 6.9 },
  { year: 2018, gdp: 91.9, growth: 6.7 },
  { year: 2019, gdp: 98.7, growth: 6.0 },
  { year: 2020, gdp: 101.4, growth: 2.2 },
  { year: 2021, gdp: 114.9, growth: 8.4 },
  { year: 2022, gdp: 121.0, growth: 3.0 },
  { year: 2023, gdp: 126.1, growth: 5.2 },
  { year: 2024, gdp: 134.9, growth: 5.0 },
];

// Output by sector, 2024: value added in trillion yuan and share of GDP.
export const SECTORS_2024 = [
  { name: 'Primary (agriculture)', value: 9.1, share: 6.8 },
  { name: 'Secondary (industry & construction)', value: 49.2, share: 36.5 },
  { name: 'Tertiary (services)', value: 76.6, share: 56.7 },
];

// Goods trade in trillion yuan.
export const TRADE_SERIES = [
  { year: 2019, exports: 17.2, imports: 14.3 },
  { year: 2020, exports: 17.9, imports: 14.2 },
  { year: 2021, exports: 21.7, imports: 17.4 },
  { year: 2022, exports: 23.9, imports: 18.1 },
  { year: 2023, exports: 23.8, imports: 18.0 },
  { year: 2024, exports: 25.5, imports: 18.4 },
];

// Provincial-level GDP 2024, trillion yuan, with population in millions (2023).
export const PROVINCES = [
  { name: 'Guangdong', gdp: 14.16, population: 127.1, region: 'East' },
  { name: 'Jiangsu', gdp: 13.70, population: 85.3, region: 'East' },
  { name: 'Shandong', gdp: 9.86, population: 101.6, region: 'East' },
  { name: 'Zhejiang', gdp: 9.01, population: 66.3, region: 'East' },
  { name: 'Sichuan', gdp: 6.47, population: 83.7, region: 'West' },
  { name: 'Henan', gdp: 6.36, population: 98.7, region: 'Central' },
  { name: 'Hubei', gdp: 6.02, population: 58.4, region: 'Central' },
  { name: 'Fujian', gdp: 5.78, population: 41.9, region: 'East' },
  { name: 'Shanghai', gdp: 5.39, population: 24.9, region: 'East' },
  { name: 'Hunan', gdp: 5.32, population: 65.7, region: 'Central' },
  { name: 'Anhui', gdp: 5.06, population: 61.2, region: 'Central' },
  { name: 'Beijing', gdp: 4.98, population: 21.9, region: 'East' },
  { name: 'Hebei', gdp: 4.75, population: 73.9, region: 'East' },
  { name: 'Shaanxi', gdp: 3.55, population: 39.5, region: 'West' },
  { name: 'Jiangxi', gdp: 3.42, population: 45.2, region: 'Central' },
  { name: 'Liaoning', gdp: 3.26, population: 41.9, region: 'Northeast' },
  { name: 'Chongqing', gdp: 3.22, population: 32.0, region: 'West' },
  { name: 'Yunnan', gdp: 3.15, population: 46.7, region: 'West' },
  { name: 'Guangxi', gdp: 2.87, population: 50.3, region: 'West' },
  { name: 'Shanxi', gdp: 2.57, population: 34.6, region: 'Central' },
  { name: 'Inner Mongolia', gdp: 2.63, population: 24.0, region: 'West' },
  { name: 'Guizhou', gdp: 2.27, population: 38.6, region: 'West' },
  { name: 'Tianjin', gdp: 1.80, population: 13.6, region: 'East' },
  { name: 'Xinjiang', gdp: 2.05, population: 26.0, region: 'West' },
  { name: 'Heilongjiang', gdp: 1.64, population: 30.6, region: 'Northeast' },
  { name: 'Jilin', gdp: 1.44, population: 23.3, region: 'Northeast' },
  { name: 'Gansu', gdp: 1.30, population: 24.7, region: 'West' },
  { name: 'Hainan', gdp: 0.79, population: 10.4, region: 'East' },
  { name: 'Ningxia', gdp: 0.55, population: 7.3, region: 'West' },
  { name: 'Qinghai', gdp: 0.40, population: 6.0, region: 'West' },
  { name: 'Tibet', gdp: 0.28, population: 3.7, region: 'West' },
];

// Extra headline facts used on the trends page.
export const FACTS = [
  { title: '9.6 million km²', text: 'Land area, the third largest of any country.', source: SOURCES.nbs },
  { title: '78.6 years', text: 'Life expectancy at birth in 2023, up from 77.9 in 2020.', source: SOURCES.nbs },
  { title: '48,000 km', text: 'High-speed rail in operation at the end of 2024, within a 162,000 km rail network.', source: SOURCES.nbs },
  { title: '706.5 Mt', text: 'Grain output in 2024, the first year above 700 million tonnes.', source: SOURCES.nbs },
  { title: '9,852 TWh', text: 'Electricity consumed in 2024, up 6.8% on the year.', source: SOURCES.nbs },
  { title: '48.8 tn yuan', text: 'Retail sales of consumer goods in 2024, up 3.5%.', source: SOURCES.nbs },
];
