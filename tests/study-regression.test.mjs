import {test} from 'node:test';
import assert from 'node:assert/strict';
import {assessments} from '../assets/assessments.mjs';
import {R} from '../assets/atar-config.mjs';
import {createAtarCalculator} from '../assets/atar.mjs';
import {tree} from '../assets/mindmap-data.mjs';
import {parseRoute, routeHref} from '../assets/routes.mjs';
import {physicsReview, revisionHref, taskFor} from '../assets/revision.mjs';

test('four and five marks reproduce the v2.5 ATAR baseline', () => {
  const {atarPicture} = createAtarCalculator(R, () => true);
  const subjects = [['ATMAM',78], ['ATCSC',84], ['ATHBY',76], ['ATPHY',70]]
    .map(([subject,mark]) => ({subject,mark}));
  let value = atarPicture({subjects,targetAtar:null});
  assert.equal(value.aggregate,308);
  assert.equal(value.atar.toFixed(1),'96.2');
  value = atarPicture({subjects:[...subjects,{subject:'ATEALD',mark:80}],targetAtar:null});
  assert.equal(value.aggregate,318);
  assert.equal(value.atar.toFixed(1),'97.1');
});

for (const lang of ['en','zh']) {
  test(lang + ' calendar includes the 38 rows, EAL/D dates and PHY assessment route', () => {
    assert.equal(assessments[lang].length,38);
    const eald = assessments[lang].filter(row => row.subject==='EALD');
    assert.equal(eald.length,9);
    assert.equal(eald.reduce((sum,row) => sum+Number.parseInt(row.weight),0),100);
    const rows = assessments[lang].filter(row => taskFor(row) === physicsReview);
    assert.equal(rows.length,1);
    assert.equal(rows[0].date,'2026-12-09');
    const href = (page,code,params) => routeHref(lang,page,code,params);
    const resource = parseRoute(revisionHref(href,'resources','PHY',physicsReview));
    const paper = parseRoute(revisionHref(href,'papers','PHY',physicsReview));
    assert.equal(resource.argument,'PHY');
    assert.equal(resource.params.get('anchor'),physicsReview);
    assert.equal(paper.params.get('subject'),'PHY');
    assert.equal(paper.params.get('task'),physicsReview);
  });
}

test('the topic tree retains all 415 nodes without assessment branches', () => {
  const flatten = node => [node.name,...(node.children ?? []).flatMap(flatten)];
  const names = flatten(tree);
  assert.equal(names.length,415);
  assert.ok(!names.some(name => /考核与备考资源|考核与配套资源|语言、工具与考核资源/.test(name)));
});
