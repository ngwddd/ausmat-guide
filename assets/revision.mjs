import {physicsLab} from './assessment-updates.mjs';

export const physicsReview = 'phy-4b';
const slugs = {
  MAM: 'mathematics-methods', HBY: 'human-biology',
  PHY: 'physics', CSC: 'computer-science',
};
const codes = new Set([...Object.keys(slugs), 'EALD']);

export function subjectCode(value) {
  return value === 'ELD' ? 'EALD' : codes.has(value) ? value : '';
}

export function examSource(code) {
  const base = 'https://senior-secondary.scsa.wa.edu.au/further-resources/past-atar-course-exams/';
  const slug = code === 'EALD' ? 'english-as-an-additional-languagedialect' : slugs[code];
  return slug ? base + slug + '-past-atar-course-exams' : base;
}

export function revisionHref(href, page, code, task = '') {
  const subject = subjectCode(code);
  const context = new URLSearchParams();
  if (subject && page !== 'resources') context.set('subject', subject);
  if (subject === 'PHY' && task === physicsReview) context.set('task', task);
  if (page === 'timetable') context.set('anchor', 'assessments');
  if (page === 'subjects' && slugs[subject]) context.set('anchor', subject);
  if (page === 'resources' && context.has('task')) context.set('anchor', task);
  return href(page, page === 'resources' ? subject : '', context);
}

export function revisionLinks(nav, href, lang, page, code, task = '') {
  const en = lang === 'en';
  const destinations = [
    ['resources','科目复习资料','Subject revision'],
    ['timetable','考试日程','Assessment timetable'],
    ['subjects','考核范围与权重','Assessment scope and weights'],
    ['mindmap','科目导图','Subject mind map'],
    ['papers','WACE 官方历年卷','WACE past exams'],
  ];
  nav.replaceChildren(...destinations.filter(([target]) => target !== page &&
    (code !== 'EALD' || target === 'timetable' || target === 'resources' || target === 'papers'))
    .map(([target,zh,english]) => {
      const a = document.createElement('a');
      a.href = revisionHref(href,target,code,task);
      a.textContent = en ? english : zh;
      return a;
    }));
}

export function taskFor(item) {
  return item.subject === 'PHY' && item.date === physicsLab.partB ? physicsReview : '';
}
