(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = document.querySelectorAll('.cv-section, .profile-details');
  items.forEach(item => item.classList.add('reveal'));
  document.documentElement.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -25px 0px' });
  items.forEach(item => observer.observe(item));
})();

(() => {
  const translations = [
    ['.nav nav a', ['研究','论文','经历','联系']],
    ['.eyebrow', ['个人简介']],
    ['.profile h1', ['Yige (Aylin) Chen']],
    ['.role', ['计算机科学博士研究生<br><span>澳大利亚国立大学</span>']],
    ['.summary', ['陈一格是澳大利亚国立大学计算机科学博士研究生，研究生成式人工智能在计算机科学教育与软件工程实践中的应用。她关注不同任务中的人机互动，以及 AI 增强学习环境中的能力与认知要求评估。她拥有数字人文与社会学背景，综合运用质性、定量和计算研究方法。']],
    ['.location', ['澳大利亚 · 堪培拉']],
    ['.profile-details h2', ['研究兴趣','教育背景']],
    ['.profile-details li', ['人机互动','生成式 AI 与计算机科学教育','学习分析','能力本位教育与评估']],
    ['.education-row strong', ['计算机科学博士','数字人文学士（一等荣誉学位）','数字人文学士；辅修社会学']],
    ['.education-row span', ['澳大利亚国立大学 · 2023–至今','澳大利亚国立大学 · 2021–2022','澳大利亚国立大学 · 2018–2021']],
    ['.section-label', ['研究','论文','经历','学术服务','联系']],
    ['#research h2', ['研究项目']],
    ['.project h3', ['生成式 AI 应用三层框架','人机互动参与框架','能力本位教育与评估','学习目标本体','AI 访谈与学生–AI 对话']],
    ['.project p', ['研究学生、教育工作者与软件从业者对生成式 AI 的采纳和使用，结合基于 TAM2 的问卷、统计检验和质性分析，提出连接教育与行业实践的框架。','以优化（refinement）和编排（orchestration）为两个维度，提出四种人机互动模式，探讨不同任务目的和要求下适合的互动方式。','通过重新诠释的修订版布鲁姆分类法与 SOLO 分类法，研究计算机科学教育中的能力评估。目前的工作包括专家出声思维研究和人类与大语言模型（LLM）标注方法。','正在开发连接计算机科学学习目标、课程、知识主题与能力的本体，结合《计算机科学课程指南 2023》（CS2023）及 RBT–SOLO 框架。','研究 AI 访谈者能否引出学生调试过程中的认知，并分析数据库课程任务中 JeepyTA 对话的教学策略。']],
    ['#publications h2', ['精选论文']],
    ['.paper-filters button', ['全部论文','第一作者']],
    ['#experience h2', ['研究经历','其他经历']],
    ['#experience .timeline strong', ['计算机科学博士研究生','访问学者','研究助理','调查处实习生']],
    ['#experience .timeline p', ['澳大利亚国立大学 · 导师：Bernardo Pereira Nunes 博士<br>预计毕业：2027 年 12 月','宾夕法尼亚大学 Penn Center for Learning Analytics','浙江大学 · 数字媒体处理与企业智能计算实验室','浙江省统计局民意调查中心']],
    ['.simple-list h3', ['科研资助','荣誉奖励','学术服务与教学']],
    ['.simple-list li', ['ANU CSS 教学与学习项目资助 — Badges（2026）','ANU 战略教学与学习项目资助 — Stubents（2024）','IEEE TCLT Student Award，ICALT（2025）','ANU Chancellor’s Letter of Commendation（2022）','审稿人，SIGCSE TS 2027','审稿人，SIGCSE Virtual 2026','审稿人，ICALT 2024','嘉宾，IEEE TCLT Women in Engineering，ICALT 2025','课程辅导，COMP2100，ANU（2024）']],
    ['.simple-list', null],
    ['#contact h2', ['联系方式']],
    ['.footer-inner a', ['返回顶部']]
  ];
  translations.pop();
  translations.push(['#contact h2',['联系方式']],['.footer-inner a',['返回顶部']]);
  const serviceHeading = document.querySelector('.simple-list').previousElementSibling;
  const serviceEnglish = serviceHeading.innerHTML;
  const entries = translations.filter(([, values]) => values).map(([selector, values]) => ({nodes:[...document.querySelectorAll(selector)], values, originals:[...document.querySelectorAll(selector)].map(el=>el.innerHTML)}));
  const langButtons = [...document.querySelectorAll('[data-lang]')];
  const paletteButtons = [...document.querySelectorAll('[data-palette-choice]')];
  function language(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    entries.forEach(({nodes,values,originals}) => nodes.forEach((node,i) => { if (lang === 'zh' && values[i] !== undefined) node.innerHTML=values[i]; else if (lang === 'en') node.innerHTML=originals[i]; }));
    serviceHeading.innerHTML=lang === 'zh' ? '科研资助、荣誉与学术服务' : serviceEnglish;
    document.querySelector('.palette-menu summary').textContent=lang === 'zh' ? '配色' : 'Color';
    langButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    try {localStorage.setItem('yige-language',lang);} catch (_) {}
  }
  function palette(name) {
    document.documentElement.dataset.palette=name;
    paletteButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.paletteChoice===name)));
    try {localStorage.setItem('yige-palette',name);} catch (_) {}
  }
  langButtons.forEach(b=>b.addEventListener('click',()=>language(b.dataset.lang)));
  paletteButtons.forEach(b=>b.addEventListener('click',()=>{palette(b.dataset.paletteChoice);document.querySelector('.palette-menu').open=false;}));
  try {language(localStorage.getItem('yige-language') || 'en');palette(localStorage.getItem('yige-palette') || 'blue');} catch (_) {language('en');palette('blue');}
})();

(() => {
  const filters = [...document.querySelectorAll('[data-filter]')];
  const papers = [...document.querySelectorAll('.paper')];
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    papers.forEach((paper, i) => { paper.hidden = button.dataset.filter === 'first' && i >= 4; });
  }));
  const progress = document.querySelector('.reading-progress');
  const update = () => {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, window.scrollY / distance) : 0})`;
  };
  window.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', update, {passive:true});
  update();
})();

(() => {
  const surface = document.querySelector('.profile');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!surface || reduced.matches || !window.matchMedia('(hover: hover)').matches) return;
  let frame = 0;
  surface.addEventListener('pointermove', event => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = surface.getBoundingClientRect();
      surface.style.setProperty('--light-x', `${Math.max(0, Math.min(100, (event.clientX - box.left) / box.width * 100))}%`);
      surface.style.setProperty('--light-y', `${Math.max(0, Math.min(100, (event.clientY - box.top) / box.height * 100))}%`);
    });
  }, {passive:true});
  surface.addEventListener('pointerleave', () => {
    surface.style.removeProperty('--light-x');
    surface.style.removeProperty('--light-y');
  });
})();
