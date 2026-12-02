import {physicsLab} from './assessment-updates.mjs';
import {physicsReview, revisionHref} from './revision.mjs';

export function physicsReviewCard(lang, href) {
  const t = (en,zh) => lang === 'en' ? en : zh;
  const section = document.createElement('section');
  section.id = physicsReview;
  section.className = 'panel physics-review';
  section.innerHTML = `
    <p class="tag">${t('PHY · School written assessment','PHY · 校内笔试')}</p>
    <h2>${t('Task 4B · Start revision','任务 4B · 开始复习')}</h2>
    <p>${t(
      `May 2026 intake. Task 4A: lab and data collection on ${physicsLab.partA}. Task 4B: written assessment on ${physicsLab.partB}. Together they carry ${physicsLab.weight}. Follow the school notice for what to bring; the detailed question scope has not been verified.`,
      `2026 年 5 月入学批次。任务 4A 于 ${physicsLab.partA} 进行实验与数据采集，任务 4B 于 ${physicsLab.partB} 进行笔试，两部分合计 ${physicsLab.weight}。携带要求以校方通知为准。具体题目范围尚未核实。`)}</p>
    <nav class="reading-links"><a href="${revisionHref(href,'timetable','PHY',physicsReview)}">${t('View PHY schedule','查看 PHY 日程')}</a><a href="${revisionHref(href,'papers','PHY',physicsReview)}">${t('Separate resource: WACE past exams','独立资源：WACE 历年卷')}</a></nav>
    <h3>${t('Worked example · Gradient from experimental data','自编示例 · 从实验数据求斜率')}</h3>
    <p>${t('The following spring data are invented for practice. They illustrate a transferable analysis skill and do not describe the actual Task 4B scope or a WACE question.',
      '以下弹簧数据为自编练习，用于练习通用的数据分析方法。它们不代表 4B 的实际范围，也不是 WACE 真题。')}</p>
    <div class="tw"><table><thead><tr><th scope="col">${t('Extension (cm)','伸长量（cm）')}</th><th scope="col">${t('Force (N)','拉力（N）')}</th></tr></thead><tbody>
      <tr><td>1.0</td><td>0.50</td></tr><tr><td>2.0</td><td>1.00</td></tr><tr><td>3.0</td><td>1.50</td></tr>
    </tbody></table></div>
    <ol>
      <li>${t('Plot extension x on the horizontal axis in metres and force F on the vertical axis in newtons.','横轴为伸长量 x，单位 m。纵轴为拉力 F，单位 N。')}</li>
      <li>${t('Use two well-separated points on the best-fit line: (0.010 m, 0.50 N) and (0.030 m, 1.50 N).','从最佳拟合直线上取相距较远的两点：(0.010 m, 0.50 N) 和 (0.030 m, 1.50 N)。')}</li>
      <li>${t('Calculate ΔF/Δx = (1.50 − 0.50)/(0.030 − 0.010) = 50 N/m. The gradient is the spring constant k in F = kx.','斜率 ΔF/Δx = (1.50 − 0.50)/(0.030 − 0.010) = 50 N/m。根据 F = kx，斜率是弹簧劲度系数 k。')}</li>
    </ol>
    <h3>${t('Try it now','现在练一题')}</h3>
    <p>${t('A second spring’s best-fit line passes through (2.0 cm, 0.60 N) and (5.0 cm, 1.50 N). Calculate its spring constant, predict the force at 4.0 cm, and suggest one way to reduce random measurement error.',
      '另一根弹簧的最佳拟合线经过 (2.0 cm, 0.60 N) 与 (5.0 cm, 1.50 N)。求劲度系数，预测伸长 4.0 cm 时的拉力，并提出一种减少随机测量误差的方法。')}</p>
    <details><summary>${t('Show the step-by-step answer','查看分步答案')}</summary><ol>
      <li>${t('Convert the change in extension: 5.0 − 2.0 = 3.0 cm = 0.030 m.','换算伸长量差值：5.0 − 2.0 = 3.0 cm = 0.030 m。')}</li>
      <li>${t('Compute the gradient: k = (1.50 − 0.60)/0.030 = 30 N/m.','计算斜率：k = (1.50 − 0.60)/0.030 = 30 N/m。')}</li>
      <li>${t('Interpolate at 4.0 cm: 0.60 N + (30 N/m)(0.040 − 0.020 m) = 1.20 N.','在 4.0 cm 处做内插：0.60 N + (30 N/m)(0.040 − 0.020 m) = 1.20 N。')}</li>
      <li>${t('Repeat the extension reading at each load and average the readings to reduce random variation.','在每个负载下重复测量伸长量并取平均值，以减少随机波动。')}</li>
    </ol></details>`;
  return section;
}
