'use strict';

const config = {
  socials: [],
  managerUrl: '',
  earlyBooking: true // Set false when preliminary booking ends; regular prices remain.
};

const plans = [
  {
    id:'full',
    title:'Полное сопровождение',
    price:'15 000 ₽',
    early:'13 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'проверка техники с каждой тренировки',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь с каждой тренировки',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь'
    ],
    highlight:'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
  },
  {
    id:'light',
    title:'Сопровождение Лайт',
    price:'10 000 ₽',
    early:'8 000 ₽',
    items:[
      'индивидуальный протокол под запрос',
      'расчет БЖУ и его корректировка под форму один раз в 14 дней',
      'обратная связь 2 раза в неделю на возникающие вопросы',
      'проверка техники 10-12 видео раз в неделю',
      'онлайн растяжка 1 раз в неделю',
      'видеоматериалы с техникой',
      'корректировка техники и развернутая обратная связь до 10 видео 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ],
    no:[
      'проверка и корректировка техники с каждой тренировки',
      'ежедневная обратная связь',
      'ежедневная проверка дневника питания (на данном тарифе дневник питания ведете самостоятельно)',
      'всё сопровождение происходит под наблюдением Виктории в одном чате с тренером'
    ]
  },
  {
    id:'home',
    title:'Я дома',
    price:'12 000 ₽',
    early:'10 000 ₽',
    items:[
      'групповые онлайн тренировки с тренером в живом формате (*при желании Вы можете приобрести за отдельную плату индивидуальные тренировки)',
      'расчет БЖУ и его корректировка под форму раз в 12-14 дней',
      'ежедневная проверка дневника питания',
      'ежедневная обратная связь',
      'онлайн растяжка 1 раз в неделю',
      'прямые эфиры от Виктории 2 раза в месяц',
      'ежемесячные челенджи с призами за лучший результат',
      'полезные файлы облегчающие внедрение рекомендаций в свою жизнь',
      'каждая корректировка БЖУ и рекомендаций проходит через личный отчет Виктории от вашего тренера'
    ]
  }
];

const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
};

// Keep current prices, exact approved feature order and exclusions.
const orders = [[7,0,3,1,2,6,5,8,9,10],[10,3,6,0,2,1,5,4,7,8,9],[8,0,3,1,2,4,5,6,7]];
const previews = ['ежедневная обратная связь','обратная связь 2 раза в неделю','групповые онлайн тренировки'];
const showEarly = config.earlyBooking;
document.querySelector('#offer-info').hidden = !showEarly;
function feature(text, included = true) {
  const line = el('li', 'feature' + (included ? '' : ' excluded'));
  const mark = el('span', 'mark', included ? '✓' : '✕');
  mark.setAttribute('aria-label', included ? 'Входит' : 'Не входит');
  line.append(mark, el('span', 'feature-text', text));
  return line;
}
function buildFeatures(index) {
  const plan = plans[index];
  const list = el('ul', 'plan-features');
  if (plan.highlight) list.append(feature(plan.highlight));
  for (const i of orders[index]) list.append(feature(plan.items[i]));
  for (const text of plan.no || []) list.append(feature(text, false));
  return list;
}
function priceBlock(plan) {
  const price = el('span', 'plan-card-pricing');
  if (showEarly && plan.early) {
    const regular = el('s', 'plan-regular-amount', plan.price);
    regular.setAttribute('aria-label', 'Основная стоимость ' + plan.price);
    price.append(regular, el('strong', 'plan-price', plan.early));
  } else price.append(el('strong', 'plan-price', plan.price));
  return price;
}
function disclosure(index, withPrice) {
  const plan = plans[index];
  const card = el('details', withPrice ? 'tariff-disclosure' : 'detail-disclosure');
  const summary = el('summary', 'tariff-summary' + (withPrice ? ' has-price' : ''));
  const copy = el('span', 'plan-card-copy');
  copy.append(el('span', 'plan-card-title', plan.title));
  if (withPrice) copy.append(el('span', 'plan-card-preview', previews[index]));
  summary.append(copy);
  if (withPrice) summary.append(priceBlock(plan));
  const status = el('span', 'disclosure-status');
  const label = el('span', 'disclosure-label', 'Условия сопровождения');
  const arrow = el('span', 'disclosure-chevron');
  arrow.setAttribute('aria-hidden', 'true');
  status.append(label, arrow);
  summary.append(status);
  card.append(summary, buildFeatures(index));
  card.addEventListener('toggle', () => {
    label.textContent = card.open ? 'Свернуть условия' : 'Условия сопровождения';
  });
  return card;
}
const selector = document.querySelector('#plan-selector');
for (const [index] of plans.entries()) selector.append(disclosure(index, true));

const managerLink = document.querySelector('#manager-link');
if (managerLink && config.managerUrl.startsWith('https://')) {
  managerLink.href = config.managerUrl;
  managerLink.target = '_blank';
  managerLink.rel = 'noopener noreferrer';
  managerLink.removeAttribute('aria-disabled');
}

const socials = document.querySelector('#socials');
for (const social of config.socials) {
  if (!social.url?.startsWith('https://')) continue;
  const a = el('a', '', social.label);
  a.href = social.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  socials.append(a);
}
socials.hidden = !socials.childElementCount;

const cookie = document.querySelector('#cookie-banner');
const cookieKey = 'gurina-cookie-choice-v1';
function getStoredChoice() {
  try { return localStorage.getItem(cookieKey); } catch { return null; }
}
function saveChoice(choice) {
  try { localStorage.setItem(cookieKey, JSON.stringify({ choice, at: new Date().toISOString() })); } catch {}
  cookie.hidden = true;
}
cookie.hidden = !!getStoredChoice();
document.querySelector('#cookie-all').addEventListener('click', () => saveChoice('all'));
document.querySelector('#cookie-essential').addEventListener('click', () => saveChoice('essential'));
document.querySelector('#cookie-settings').addEventListener('click', () => {
  cookie.hidden = false;
  document.querySelector('#cookie-essential').focus();
});

