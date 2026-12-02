import {physicsReview, revisionLinks, subjectCode} from './revision.mjs';

export function enhanceReading(root, lang) {
  for (const region of root.querySelectorAll('.tw')) {
    if (!region.querySelector('table')) continue;
    region.tabIndex = 0;
    region.setAttribute('role', 'region');
    region.setAttribute('aria-label', lang === 'en' ? 'Horizontally scrollable table' : '可横向滚动的表格');
  }
}

export function mountAssessmentFilter({root, lang, href}) {
  const filter = root.querySelector('#assessment-subject');
  const status = root.querySelector('#assessment-matches');
  const rows = [...root.querySelectorAll('tr[data-due]')];
  let route;
  filter.addEventListener('change', () => {
    const params = new URLSearchParams(route.params);
    filter.value ? params.set('subject', filter.value) : params.delete('subject');
    params.delete('task');
    location.hash = href('timetable', '', params);
  });
  return next => {
    route = next;
    const subject = subjectCode(route.params.get('subject'));
    revisionLinks(root.querySelector('.note-head nav'),href,lang,'timetable',subject,route.params.get('task'));
    filter.value = [...filter.options].some(option => option.value === subject) ? subject : '';
    let shown = 0;
    for (const row of rows) {
      row.hidden = Boolean(filter.value && (row.dataset.subject ?? row.cells[0].textContent.trim()) !== filter.value);
      if (!row.hidden) shown++;
    }
    status.textContent = lang === 'en' ? shown + ' assessments' : '显示 ' + shown + ' 项考核';
    for (const row of rows) row.classList.toggle('assessment-selected',
      !row.hidden && row.dataset.review === physicsReview && route.params.get('task') === physicsReview);
  };
}

export function mountRevisionPage({root,lang,href}, page) {
  const nav = root.querySelector('.note-head nav:last-of-type');
  return ({params}) => {
    const code = subjectCode(params.get('subject')) || subjectCode(params.get('anchor'));
    revisionLinks(nav,href,lang,page,code,params.get('task'));
  };
}
