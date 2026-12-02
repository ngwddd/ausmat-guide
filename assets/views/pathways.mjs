import {checkedOn, pathways} from '../admission-data.mjs';

const aliases = [
  ['Monash University Malaysia','Monash Malaysia','莫纳什大学马来西亚校区','莫纳什','蒙纳士','莫那什'],
  ['Computer Science','Computing','CS','计算机科学','电脑科学'],
  ['Artificial Intelligence','AI','人工智能'],
  ['Data Science','数据科学'],
  ['Software Engineering','软件工程'],
  ['Digital Business','数字商业'],
  ['Sunway University','Sunway','双威大学','双威'],
  ['Deakin University','迪肯大学'],
  ['National University of Singapore','NUS','新加坡国立大学'],
  ['Nanyang Technological University','NTU','南洋理工大学'],
  ['University of Oxford','牛津大学'],
  ['University of Cambridge','剑桥大学'],
  ['The University of Hong Kong','HKU','香港大学'],
];

const normalize = value => value.normalize('NFKC').toLowerCase();

export default {
  en: '<div class="note-head"><h1>Where a WACE ATAR can take you</h1><p>Compare published course scores and country-specific application benchmarks. Check whether each institution accepts your offshore WACE documentation for your intake.</p></div><div id="pathway-filters" class="filters"></div><p id="pathway-status" role="status"></p><div id="pathway-results" class="cards-grid"></div>',
  zh: '<div class="note-head"><h1>用 WACE ATAR 申请哪些院校</h1><p>比较院校公布的专业分数和不同地区的申请门槛。请按入学批次确认院校是否接受你的海外 WACE 证件。</p></div><div id="pathway-filters" class="filters"></div><p id="pathway-status" role="status"></p><div id="pathway-results" class="cards-grid"></div>',
};

export function mount({root, lang}) {
  const en = lang === 'en';
  const t = (english, chinese) => en ? english : chinese;
  const names = new Map([['Australia','澳大利亚'],['Malaysia','马来西亚'],['Singapore','新加坡'],['Hong Kong SAR','中国香港'],['United Kingdom','英国'],['New Zealand','新西兰'],['Ireland','爱尔兰']]);
  const qualifications = {
    wace:t('WACE or WA listed','明列 WACE 或西澳学历'),
    ausmat:t('AUSMAT listed','明列 AUSMAT'),
    atar:t('Australian ATAR listed','列出澳洲 ATAR'),
  };
  const field = (label, input) => {
    const node = document.createElement('label');
    node.className = 'field';
    node.append(label, input);
    return node;
  };
  const countries = [...new Set(pathways.map(x => x.country))].sort();
  const country = document.createElement('select');
  country.append(new Option(t('All destinations','所有地区'), ''), ...countries.map(value => new Option(t(value,names.get(value) ?? value),value)));
  const search = document.createElement('input');
  search.type = 'search';
  const qualification = document.createElement('select');
  qualification.append(new Option(t('All pathways','全部学历路径'),''), ...Object.entries(qualifications).map(([key,label])=>new Option(label,key)));
  const rank = document.createElement('input');
  rank.type = 'number';
  rank.min = '0';
  rank.max = '99.95';
  rank.step = '0.05';
  const results = root.querySelector('#pathway-results');
  const status = root.querySelector('#pathway-status');
  root.querySelector('#pathway-filters').append(field(t('Destination','留学地区'),country), field(t('Qualification evidence','学历依据'),qualification), field(t('Course or institution','专业或院校'),search), field(t('Maximum published ATAR','最高门槛 ATAR'),rank));
  const index = pathways.map(row => {
    const fields = [row.university,row.course,row.country,names.get(row.country) ?? '',
      qualifications[row.qualification],row.qualification,row.req,row.reqZh];
    const matchedAliases = aliases.filter(([key]) => fields.slice(0,2).some(value => normalize(value).includes(normalize(key))));
    return {row, searchable:normalize([...fields, ...matchedAliases.flat()].join(' ')),
      joined:matchedAliases.flat().filter(value => /^\p{Script=Han}+$/u.test(value))};
  });
  function render() {
    const max = rank.valueAsNumber;
    if (rank.value && (!Number.isFinite(max) || max < 0 || max > 99.95)) {
      status.textContent = t('Enter an ATAR between 0 and 99.95.', '请输入 0 至 99.95 的 ATAR。');
      results.replaceChildren();
      return;
    }
    const words = normalize(search.value).match(/[\p{L}\p{N}]+/gu) ?? [];
    const rows = index.filter(({row,searchable,joined}) => (!country.value || row.country === country.value) &&
      (!qualification.value || row.qualification === qualification.value) &&
      (!Number.isFinite(max) || row.atar <= max) && words.every(word => searchable.includes(word) ||
        joined.some(first => word.startsWith(first) && joined.includes(word.slice(first.length))))).map(({row}) => row);
    status.textContent = t(`${rows.length} records · checked ${checkedOn}`, `${rows.length} 条记录 · 核对于 ${checkedOn}`);
    results.replaceChildren(...rows.map(row => {
      const card = document.createElement('article');
      card.className = 'panel resource';
      const title = document.createElement('h2');
      title.textContent = row.course;
      const place = document.createElement('p');
      place.textContent = row.university + ' · ' + t(row.country,names.get(row.country) ?? row.country);
      const score = document.createElement('strong');
      score.className = 'tag';
      score.textContent = 'ATAR ' + row.atar + ' · ' + (row.kind === 'program' ? t('Course threshold','专业门槛') : t('Qualification benchmark','学历申请参考'));
      const detail = document.createElement('p');
      detail.textContent = t(row.req,row.reqZh);
      const credential = document.createElement('p');
      credential.textContent = qualifications[row.qualification];
      const link = document.createElement('a');
      link.href = row.url;
      link.textContent = t('Check the university source','查看院校出处');
      card.append(title,place,score,credential,detail,link);
      return card;
    }));
  }
  country.addEventListener('change',render);
  qualification.addEventListener('change',render);
  search.addEventListener('input',render);
  rank.addEventListener('input',render);
  render();
}
