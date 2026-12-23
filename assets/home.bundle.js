// 网站内容总入口。
// 新增或修改项目、文章、产品、视频、书籍时，优先只编辑这个文件。
window.HOU_SITE = {
  projects: [
    { name: 'AIBEEP', description: 'AI与企业增长资讯研究', status: '持续迭代', href: 'projects/aibeep.html', kind: 'lab' },
    { name: 'AI浏览器自动化', description: '在授权范围内探索重复网页操作的自动化。', status: '实验中', href: 'projects/browser-agent.html', kind: 'lab' },
    { name: '商业机会雷达', description: '整理需求、商业线索与验证思路。', status: '研究中', href: 'projects/opportunity-radar.html', kind: 'growth' },
    { name: '互联网生意研究看板', description: '把项目资料、渠道、成本与指标整理为档案。', status: '原型中', href: 'projects/business-atlas.html', kind: 'growth' },
    { name: '增长与数据诊断', description: '从素材、渠道到承接链路排查问题。', status: '长期实践', href: 'projects/growth-fieldwork.html', kind: 'growth' },
    { name: '内容档案', description: '记录真实项目、实验和复盘。', status: '持续整理', href: 'projects/field-notes.html', kind: 'notes' }
  ],

  notes: [
    {
      slug: 'xianyu',
      title: '我在闲鱼研究了几百个商品',
      description: '从商品背后的真实需求入手，观察可交付的小生意。',
      category: '商业探索',
      image: 'research-xianyu.webp',
      thumbnail: 'research-xianyu-thumb.webp',
      body: [
        '研究问题：闲鱼上的商品究竟在解决什么具体需求？',
        '观察到设计、办公自动化、网站定制等服务的共同点，是客户往往有明确交付目标。下一步是选择一个需求，发布小规模服务，记录咨询、成交与交付成本。'
      ]
    },
    {
      slug: 'english',
      title: '我用AI搭建英语学习工具',
      description: '为自己的英语学习设计听说练习网页，记录开发和迭代过程。',
      category: 'AI实践',
      image: 'research-english.webp',
      thumbnail: 'research-english-thumb.webp',
      body: [
        '我需要能在手机上使用的英语练习工具。',
        '已经尝试用 AI 开发个人学习网页，重点是发音、听力和复习。当前继续优化朗读速度与自然度，暂不提供未确认的公开体验地址。'
      ]
    },
    {
      slug: 'musk',
      title: '我用AI分析马斯克的公开发言',
      description: '用公开资料研究商业判断，区分原始信息和推论。',
      category: '商业研究',
      image: 'research-musk.webp',
      thumbnail: 'research-musk-thumb.webp',
      body: [
        '研究对象是马斯克的公开发言、访谈与演讲。',
        '将资料整理为可检索的记录，再按主题分析其商业观点。公开言论不等于确定的未来，分析也需要保留来源与验证边界。'
      ]
    },
    {
      slug: 'growth',
      title: '广告投放的诊断思路',
      description: '从素材、流量、转化与线索质量逐项检查。',
      category: '商业增长',
      image: 'diagnosis.webp',
      body: [
        '广告成本变化往往是多个环节共同作用。',
        '先看消耗、素材表现，再检查落地页、线索质量和销售承接。通过小规模实验验证原因，而非盲目调整价格。'
      ]
    }
  ],

  products: [
    { id: 'english', category: '学习资料', name: '英语学习工具', state: '体验介绍', desc: '为自己的英语学习设计的听说练习工具。', detail: '已经做过个人学习网页实验；当前商城尚未配置可确认的在线体验地址。', type: 'LEARNING', number: '03' },
    { id: 'validation', category: '效率模板', name: '需求验证记录表', state: '免费下载', desc: '从发现需求到成交验证，记录真实数据和下一步。', detail: '适合在闲鱼、小红书等渠道尝试新品的人。包含需求来源、客户问题、曝光、询问、订单、成本和复盘字段。CSV 可用 Excel 或其他表格软件打开。', type: 'VALIDATE', number: '04', download: 'downloads/validation.csv' }
  ],

  featuredVideo: {
    eyebrow: '视频 · 抖音',
    title: '我研究了373个赚钱项目，发现方向错了',
    description: '',
    image: 'douyin-7709504316477934857.jpg',
    href: 'https://www.douyin.com/video/7709504316477934857'
  },

  featuredArticle: {
    category: '微信公众号',
    title: '我让AI整理了373个赚钱方法，发现“能做”和“能赚钱”差得很远',
    description: '从项目清单回到真实需求、成交和交付，重新思考应该怎样选择项目。',
    image: 'research-373.webp',
    thumbnail: 'research-373-thumb.webp',
    href: 'https://mp.weixin.qq.com/s/qscCOEBJ2KiBs-fmlXdbVg'
  },

  featuredBook: {
    eyebrow: '原创电子书 · 免费下载',
    title: '造一门生意：从想法到第一笔收入',
    description: '把一个想法，变成能持续赚钱的小生意。',
    image: 'book-build-a-business.webp',
    downloads: [
      { label: '下载 PDF', href: 'downloads/build-a-business-first-income.pdf' },
      { label: '下载 EPUB', href: 'downloads/build-a-business-first-income.epub' }
    ]
  },

  externalLinks: [
    { name: 'Meta广告资料库', description: '研究正在投放的广告与创意。', href: 'https://www.facebook.com/ads/library/', category: '广告研究' },
    { name: 'TikTok Creative Center', description: '查看广告创意、趋势与案例。', href: 'https://ads.tiktok.com/business/creativecenter/', category: '广告研究' },
    { name: 'Upwork', description: '观察海外自由职业服务需求。', href: 'https://www.upwork.com/', category: '需求验证' },
    { name: 'Gumroad', description: '研究数字产品与产品分发渠道。', href: 'https://gumroad.com/', category: '数字产品' },
    { name: 'Product Hunt', description: '发现新产品与独立开发项目。', href: 'https://www.producthunt.com/', category: '产品研究' }
  ],

  validationTasks: [
    '收集10个海外客户真实需求',
    '制作一个可展示的最小交付样例',
    '向目标客户验证需求与愿付价格',
    '记录首批真实咨询与订单',
    '复盘交付成本，决定是否继续'
  ]
};

// 正式发布目录。书籍和模板引用已有资料，避免重复维护下载链接。
{
  const site = window.HOU_SITE;
  const book = site.featuredBook;
  const sheet = site.products.find(item => item.id === 'validation');
  const defaults = {
    status: '已上线', pricing: '免费使用', price: '免费', featured: true,
    trial: '', purchase: '', apply: '', released: null, updated: null,
    feedback: 'https://x.com/LaohouGrowth', screenshots: [], changelog: []
  };
  site.catalog = [
    {
      ...defaults, id: 'book-business', slug: 'build-a-business', name: book.title,
      category: '数字商品', icon: '书', image: '/assets/' + book.image,
      summary: book.description, description: '围绕从想法到第一笔收入的过程，讨论如何选择并验证一个小生意。',
      features: ['PDF 固定版式阅读', 'EPUB 电子书阅读'], audience: '正在选择创业方向、准备验证第一个想法的读者。',
      tutorial: '按阅读设备选择格式。电脑可用 PDF 阅读器，手机或电子书阅读器可导入 EPUB。',
      downloads: book.downloads.map(d => ({ label: d.label, href: '/' + d.href })),
      rights: '两个格式均可免费下载。', changelog: ['已提供 PDF 和 EPUB 两种格式。'],
      faq: [['两种格式怎么选？','希望保留排版可选 PDF，希望调整字号可选 EPUB。']],
      seo: { title: book.title + ' · 电子书下载', description: book.description, image: '/assets/' + book.image }
    },
    {
      ...defaults, id: sheet.id, slug: 'demand-validation', name: sheet.name,
      feedbackQuestion: '你正在验证什么项目，填这张表时卡在哪一步？',
      feedbackApi: '',
      example: [
        '需求来源：闲鱼上的设计、办公自动化和网站定制服务。当前笔记记录的是商品观察。',
        '验证假设：客户更容易说清楚要交付什么。可以挑一个有明确交付物的需求进行测试。',
        '下一步：发布一次小规模服务，记录咨询、成交和交付成本。',
        '用户原话、订单量和成交金额：目前没有对应记录，先留空，待实际测试后填写。'
      ],
      category: '数据与商业研究', icon: '表', image: '/assets/validation-preview.png',
      screenshots: ['/assets/validation-preview.png'], summary: sheet.desc, description: sheet.detail,
      features: ['整理需求来源与用户原话','跟踪曝光、咨询、订单和直接成本','记录验证结论与下一步'],
      audience: '正在试卖商品、服务或数字产品的个人开发者与创业者。',
      tutorial: '下载 CSV，用表格软件按 UTF-8 打开，按测试动作逐行填写。',
      downloads: [{label: '下载 CSV', href: '/' + sheet.download}], rights: '免费获取完整 CSV 模板。',
      changelog: ['已提供包含 15 个字段的 CSV 模板。'],
      faq: [['下载后为什么只有表头？','这是空白记录表，从第二行开始填写自己的验证数据。']],
      seo: { title: sheet.name + ' · CSV 模板下载', description: sheet.desc, image: '/assets/validation-preview.png' }
    }
  ];
}

;
const $=id=>document.getElementById(id), content=$('content');
const paths={home:'M3 10 12 3l9 7v10H3z M9 20v-6h6v6',notes:'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',lab:'M9 3h6 M10 3v7L4 20h16l-6-10V3 M7 16h10',store:'M4 8h16l1 13H3z M8 8V6a4 4 0 0 1 8 0v2',globe:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M2 12h20 M12 2c-6 6-6 14 0 20 M12 2c6 6 6 14 0 20',tools:'M14 6l4 4 3-3a6 6 0 0 1-7 7l-8 7-3-3 7-8a6 6 0 0 1 7-7z',growth:'M3 19V5 M3 19h18 M6 15l5-5 4 3 6-8 M16 5h5v5',design:'M3 18 14 7l4 4L7 22H3z M15 6l2-2 4 4-2 2',user:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M4 21v-2a8 8 0 0 1 16 0v2',star:'M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',link:'M9 15l6-6 M8 17l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0 M16 7l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0'};
const icon=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[k]||paths.notes}"/></svg>`;
const groups=[['内容',[['home','首页','home'],['notes','文章与笔记','notes'],['videos','视频','notes'],['books','书籍','notes']]],['项目与资源',[['lab','AI实验室','lab'],['research','商业研究','growth'],['store','资源下载','store'],['tools','工具推荐','tools']]],['联系',[['growth','商业合作','growth'],['about','关于我','user']]]];
const routes=groups.flatMap(([g,items])=>items.map(x=>({group:g,id:x[0],title:x[1],icon:x[2]})));
const site=window.HOU_SITE||{projects:[],notes:[],products:[],externalLinks:[],validationTasks:[]};
const projects=site.projects.map(p=>[p.name,p.description,p.status,p.href,p.kind]);
const notes=site.notes.map(n=>[n.title,n.description,n.category,n.slug,n.image]);
const noteBody=Object.fromEntries(site.notes.map(n=>[n.slug,n.body]));
const external=site.externalLinks.map(x=>[x.name,x.description,x.href,x.category]);
const products=site.products, featuredVideo=site.featuredVideo, featuredArticle=site.featuredArticle, featuredBook=site.featuredBook, images={english:'english.webp'};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const head=(t,d)=>`<div class="pagehead"><h1>${t}</h1><p>${d}</p></div>`,section=(t,body,link='')=>`<section class="section"><div class="sectionhead"><h2>${t}</h2>${link}</div>${body}</section>`,grid=items=>`<div class="grid">${items.join('')}</div>`,list=items=>`<div class="list">${items.join('')}</div>`,tile=(t,d,k,url,status='')=>`<a class="card" href="${url}" ${url.startsWith('https:')?'target="_blank" rel="noopener"':''}><div class="cardtop"><span class="tileicon">${icon(k)}</span>${status?`<span class="pill">${status}</span>`:''}</div><h3>${t}</h3><p>${d}</p><div class="cardfoot">查看详情 <span>↗</span></div></a>`,row=(t,d,meta,href,k='notes')=>`<a class="listrow" href="${href}" ${href.startsWith('https:')?'target="_blank" rel="noopener"':''}><span class="tileicon">${icon(k)}</span><div><h3>${t}</h3><p>${d}</p></div><span class="meta">${meta}　↗</span></a>`;
const noteRows=()=>list(notes.map(n=>row(n[0],n[1],n[2],`#note/${n[3]}`)));
const projectRows=ps=>list(ps.map(p=>row(p[0],p[1],p[2],p[3],p[4])));
function productGrid(ps){return ps.length?grid(ps.map(p=>`<article class="card productcard">${images[p.id]?`<img class="productimg" src="assets/${images[p.id]}" alt="${p.name}示意图">`:`<span class="tileicon">${icon('notes')}</span>`}<h3>${p.name}</h3><p>${p.desc}</p><div class="cardfoot"><span class="pill">${p.state}</span><button class="btn" data-product="${p.id}">详情</button></div></article>`)):'<div class="empty">这里还没有可用资源。</div>'}
const articleCard=(t,d,meta,href,image)=>`<a class="card" href="${href}" ${href.startsWith('https:')?'target="_blank" rel="noopener"':''}><img class="productimg" src="assets/${image}" alt="${t}封面"><span class="pill">${meta}</span><h3>${t}</h3><p>${d}</p><div class="cardfoot">阅读内容 <span>↗</span></div></a>`;
function modal(t,body){$('modalTitle').textContent=t;$('modalBody').innerHTML=body;$('modal').showModal()}
function render(){let id=location.hash.slice(1)||'home';let route=routes.find(r=>r.id===id)||routes.find(r=>r.id===(id.startsWith('note/')?'notes':id.startsWith('global/')?'global':'home'));$('crumb').textContent=route.group+' / '+route.title;$('nav').innerHTML=groups.map(([g,items])=>`<div class="group">${g}</div>${items.map(([v,t,k])=>`<a class="navitem ${route.id===v?'active':''}" ${route.id===v?'aria-current="page"':''} href="#${v}">${icon(k)}${t}</a>`).join('')}`).join('');let html='';
if(id==='home')html=`<section class="intro"><div><div class="identity">AI工具 · 实用资源 · 商业增长</div><h1>你好，我是侯同学。</h1><p>8年互联网广告营销经验，持续研究AI工具、商业增长和全球互联网生意。记录真实的研究、实践和结果，也把有价值的想法做成产品。</p><div class="actions"><a href="#store" class="btn primary">看看我做的产品 ↗</a><a href="#notes" class="btn">读我的实践笔记</a></div></div><img class="portrait" src="assets/avatar.jpg" alt="侯同学本人" width="112" height="112"></section>`+section('我正在做的事',grid([tile('AI工具开发','用AI解决真实的工作与学习问题。','lab','#lab'),tile('商业项目研究','拆解案例、发现需求、验证思路。','growth','#research'),tile('出海探索','研究全球产品与海外营销。','globe','#global')]))+section('最近的实践',noteRows(),'<a href="#notes">全部笔记 →</a>')+section('实用资源',productGrid(products.filter(p=>p.download)),'<a href="#store">浏览商城 →</a>');
else if(id==='notes')html=head('文章与实践笔记','公众号文章、真实研究、工具实验与商业复盘。')+grid([articleCard(featuredArticle.title,featuredArticle.description,featuredArticle.category,featuredArticle.href,featuredArticle.image),...notes.map(n=>articleCard(n[0],n[1],n[2],`#note/${n[3]}`,n[4]))]);
else if(id==='videos')html=head('视频','记录工具开发、商业研究和实际操作的过程。').concat(`<section class="marc-video"><a class="marc-media" aria-label="在抖音播放：${featuredVideo.title}（新窗口）" href="${featuredVideo.href}" target="_blank" rel="noopener"><img src="assets/${featuredVideo.image}" alt=""><span class="video-play" aria-hidden="true">▶</span></a><div><small>${featuredVideo.eyebrow}</small><h2>${featuredVideo.title}</h2><p>${featuredVideo.description}</p><a href="${featuredVideo.href}" target="_blank" rel="noopener">前往抖音观看 ↗</a></div></section>`);
else if(id==='books')html=head('书籍与资源','我的写作项目，以及可以直接使用的原创资源。').concat(`<section class="marc-books"><div class="marc-bookrow"><div class="marc-book-art"><img src="assets/${featuredBook.image}" alt="${featuredBook.title}"></div><div><small>${featuredBook.eyebrow}</small><h2>${featuredBook.title}</h2><p>${featuredBook.description}</p><div class="actions">${featuredBook.downloads.map(d=>`<a class="marc-button" href="${d.href}" download>${d.label}</a>`).join('')}</div></div></div><div class="marc-resource"><div><strong>需求验证记录表</strong><p>记录实际需求、订单与交付成本。</p></div><a class="marc-button" href="downloads/validation.csv" download>免费下载</a></div></section>`);
else if(id.startsWith('note/')){let n=notes.find(n=>n[3]===id.split('/')[1]);html=n?`<div class="article"><a class="btn" href="#notes">返回笔记</a>${head(n[0],n[2])}${noteBody[n[3]].map(p=>`<p>${p}</p>`).join('')}<p>这是一份阶段性研究摘要，非完整报告。</p></div>`:head('未找到笔记','请返回实践笔记。');}
else if(id==='lab')html=head('AI实验室','用真实的工作场景测试AI工具与自动化方法。')+projectRows(projects.filter(p=>p[4]==='lab'))+section('个人工具',productGrid(products.filter(p=>p.id==='english')));
else if(id==='research')html=head('商业探索','从真实需求、成本与成交结果出发，研究互联网生意。')+projectRows(projects.filter(p=>p[4]==='growth'))+section('需求验证',productGrid(products.filter(p=>p.download)));
else if(id==='store')html=head('资源下载','只展示已经可以直接下载的电子书、模板和原创资源。')+`<section class="marc-books"><div class="marc-bookrow"><div class="marc-book-art"><img src="assets/${featuredBook.image}" alt="${featuredBook.title}"></div><div><small>${featuredBook.eyebrow}</small><h2>${featuredBook.title}</h2><p>${featuredBook.description}</p><div class="actions">${featuredBook.downloads.map(d=>`<a class="marc-button" href="${d.href}" download>${d.label}</a>`).join('')}</div></div></div></section>`+section('模板与工具',productGrid(products.filter(p=>p.download)))+`<div class="notice">开发计划和未开放体验地址的产品不会出现在下载区。</div>`;
else if(id==='tools')html=head('工具推荐','公开研究入口，暂未配置联盟推广链接。')+list(external.map(x=>row(x[0],x[1],x[3],x[2],'tools')));
else if(id==='growth')html=head('商业合作','基于8年广告营销经验，关注真实业务问题与可验证的增长结果。')+grid(['广告投放诊断','素材与转化链路分析','增长方案与实战陪跑','AI工具与内容合作'].map(t=>tile(t,'具体范围、交付与费用按需求沟通。','growth','#about')))+section('合作方式',`<div class="card"><h3>先沟通需求</h3><p>请说明业务、目标、现有问题与期望交付。当前通过 X 私信交流，不承诺效果或未确认的交付时间。</p><div class="actions"><a class="btn primary" href="https://x.com/LaohouGrowth" target="_blank" rel="noopener">联系侯同学 ↗</a></div></div>`);
else if(id==='about')html=head('关于我','侯同学呀 · 独立创作者')+`<div class="article"><img class="profilephoto" src="assets/avatar.jpg" alt="侯同学本人" width="116" height="116"><h2>你好，我是侯同学。</h2><p>8年互联网广告营销经验，关注AI工具、商业增长和互联网生意。喜欢把遇到的问题做成工具，把实践过程记录下来。</p><h2>联系与合作</h2><p>欢迎交流AI应用、广告投放、数字产品与出海探索。</p><div class="actions"><a class="btn primary" href="https://x.com/LaohouGrowth" target="_blank" rel="noopener">X / Twitter ↗</a><a class="btn" href="https://github.com/2224878257-pixel" target="_blank" rel="noopener">GitHub ↗</a></div></div>`;
else html=head('页面不存在','请通过导航继续探索。');content.innerHTML=html;document.title=id==='home'?document.querySelector('meta[property="og:title"]').content:route.title+'｜侯同学呀';}
function search(){
  modal('搜索内容','<input id="query" type="search" placeholder="搜索产品、文章、工具…" aria-label="搜索内容"><div id="results" aria-live="polite"></div>');
  const items=[
    ...site.catalog.map(p=>[p.name,p.summary,'/products/'+p.slug+'/']),
    ['AIBEEP 产品中心','全部产品与工具','/products/'],
    ...routes.map(r=>[r.title,'栏目','#'+r.id]),
    [featuredArticle.title,featuredArticle.description,featuredArticle.href],
    ...notes.map(n=>[n[0],n[1],'#note/'+n[3]]),
    ...projects.map(p=>[p[0],p[1],p[3]]),
    ...external.map(e=>[e[0],e[1],e[2]])
  ];
  function update(){
    const terms=$('query').value.trim().toLowerCase().split(/\s+/);
    const matches=items.filter(([t,d])=>terms.every(term=>(t+' '+d).toLowerCase().includes(term))).slice(0,8);
    $('results').innerHTML=matches.length ? list(matches.map(([t,d,url])=>row(t,d,'',url))) : '<p>没有找到相关内容，可以试试产品名称或更短的关键词。</p>';
  }
  $('query').addEventListener('input',update);
  update();
  $('query').focus();
}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(b?.dataset.product){let p=products.find(x=>x.id===b.dataset.product);modal(p.name,`<span class="pill">${p.state}</span><p>${p.detail}</p>${p.download?`<a class="btn primary" href="${p.download}" download>免费下载 ↓</a>`:''}`)}if(e.target.closest('#results a'))$('modal').close();if(e.target.closest('#nav a')){$('sidebar').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}});
$('searchBtn').onclick=search;$('close').onclick=()=>$('modal').close();$('menu').onclick=()=>{$('sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String($('sidebar').classList.contains('open')))};$('theme').onclick=()=>{document.documentElement.classList.toggle('dark');set('hou-dark',document.documentElement.classList.contains('dark'));$('theme').textContent=document.documentElement.classList.contains('dark')?'切换浅色模式':'切换深色模式'};if(get('hou-dark',false)){document.documentElement.classList.add('dark');$('theme').textContent='切换浅色模式'};document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('modal').open){e.preventDefault();search()}});window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});render();

;
// Homepage presentation. Existing detail routes and product dialogs remain intact.
const homeSections = () => `
 <div class="marc-layout">
  <div class="marc-profile"><img src="assets/avatar-small.webp" alt="侯同学本人" class="marc-avatar"><h1>侯同学呀</h1>
   <p>8年互联网广告营销经验，目前在研究 AI、商业增长和互联网生意。</p>
   <p>喜欢用 AI 做一些实用的工具，研究不同的商业项目，也会记录自己亲自尝试的过程和结果。</p>
   <p>欢迎交流，一起做点有意思的事。</p>
   <div class="marc-social"><a href="https://x.com/LaohouGrowth" target="_blank" rel="noopener">𝕏 Twitter</a><a href="https://github.com/2224878257-pixel" target="_blank" rel="noopener">GitHub ↗</a><a href="#about">关于我 ↗</a></div>
   <div class="marc-contact"><a href="#growth">商业合作</a><a href="#store">资源下载</a></div>
  </div>
  <div class="marc-stream">
   <section class="marc-block"><div class="marc-heading"><h2>产品与工具</h2><a href="/products/">全部产品 →</a></div><div class="marc-products">
   ${site.catalog.filter(p=>p.featured && p.status!=='停止维护').map(p=>`<article class="marc-product"><div class="marc-product-top"><span class="marc-mark mark-0">${p.icon}</span><strong><a href="/products/${p.slug}/">${p.name}</a></strong><small>${p.status}</small></div><p>${p.summary}</p><div class="marc-product-bottom">${p.price} · <a href="/products/${p.slug}/">查看详情 →</a> ${p.status==='内测中' && p.apply ? `<a href="${p.apply}">申请体验</a>` : p.purchase ? `<a href="${p.purchase}">购买</a>` : p.trial ? `<a href="${p.trial}">免费使用</a>` : p.downloads?.length ? `<a href="${p.downloads[0].href}" download>免费下载</a>` : ''}</div></article>`).join('')}
   </div><div class="marc-mini">${[['AI 实验室','/lab/','AI工具与真实实验','lab'],['商业研究','#research','需求、产品与增长观察','growth'],['资源下载','#store','工具、模板与原创资源','store'],['商业合作','#growth','广告诊断与增长实践','link']].map(p=>`<a href="${p[1]}"><span>${icon(p[3])}</span><div><strong>${p[0]}</strong><p>${p[2]}</p></div></a>`).join('')}</div></section>
   <section class="marc-block marc-writing"><div><div class="marc-heading"><h2>文章精选</h2><a href="#notes">所有文章 →</a></div><div class="marc-list"><a href="${featuredArticle.href}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="assets/${featuredArticle.thumbnail || featuredArticle.image}" alt=""><div><small>${featuredArticle.category}</small><strong>${featuredArticle.title}</strong></div></a>${site.notes.slice(0,1).map(n=>`<a href="#note/${n.slug}"><img loading="lazy" decoding="async" src="assets/${n.thumbnail || n.image}" alt=""><div><small>${n.category}</small><strong>${n.title}</strong></div></a>`).join('')}</div></div><div><div class="marc-heading"><h2>研究笔记</h2><a href="#notes">全部笔记 →</a></div><div class="marc-list">${site.notes.slice(1,3).map(n=>`<a href="#note/${n.slug}"><img loading="lazy" decoding="async" src="assets/${n.thumbnail || n.image}" alt=""><div><small>${n.category}</small><strong>${n.title}</strong></div></a>`).join('')}</div></div></section>
   <section class="marc-block marc-video"><a class="marc-media" aria-label="在抖音播放：${featuredVideo.title}（新窗口）" href="${featuredVideo.href}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="assets/${featuredVideo.image}" alt=""><span class="video-play" aria-hidden="true">▶</span></a><div><small>${featuredVideo.eyebrow}</small><h2>${featuredVideo.title}</h2><p>${featuredVideo.description}</p><a href="${featuredVideo.href}" target="_blank" rel="noopener">前往抖音观看 ↗</a><p><a href="/products/demand-validation/?entry=home_video">用需求验证表试一个想法 →</a></p></div></section>
   <section class="marc-block marc-books"><div class="marc-heading"><h2>书籍与资源</h2><a href="#books">全部书籍 →</a></div><div class="marc-bookrow"><div class="marc-book-art"><img loading="lazy" decoding="async" src="assets/${featuredBook.image}" alt="${featuredBook.title}"></div><div><small>${featuredBook.eyebrow}</small><h2>${featuredBook.title}</h2><p>${featuredBook.description}</p><div class="actions">${featuredBook.downloads.map(d=>`<a class="marc-button" href="${d.href}" download>${d.label}</a>`).join('')}</div></div></div><div class="marc-resource"><div><strong>需求验证记录表</strong><p>记录真实需求、订单与交付成本。</p></div><a class="marc-button" href="downloads/validation.csv" download>免费下载</a></div></section>
   <div class="marc-end">© 2026 侯同学呀 · <a href="#about">关于我</a> · <a href="#store">资源下载</a></div>
  </div>
 </div>`;
function presentHome(){const home=!location.hash||location.hash==='#home';document.body.classList.toggle('marc-home',home);if(home)document.getElementById('content').innerHTML=homeSections();}
window.addEventListener('hashchange',presentHome);presentHome();

;
/* Keep all existing routes and page content, share the personal navigation. */
(()=>{
 const primary=[['home','首页'],['products','产品'],['lab','实验室'],['notes','文章'],['videos','视频'],['books','书籍']];
 const extra=[['research','商业研究'],['store','资源下载'],['tools','工具推荐'],['growth','商业合作'],['about','关于我']];
 const navLinks=(items,prefix)=>items.map(([id,label])=>`<a href="${['products','lab'].includes(id)?'/'+id+'/':prefix+'#'+id}" data-route="${id}">${label}</a>`).join('');
 if(document.getElementById('content')){
   const header=document.querySelector('main>header');
   const brand=document.createElement('a');brand.className='inner-brand';brand.href='#home';brand.innerHTML='<img src="assets/avatar-small.webp" alt="">侯同学呀';
   const nav=document.createElement('nav');nav.className='inner-nav';nav.setAttribute('aria-label','网站导航');nav.innerHTML=navLinks(primary,'')+`<details><summary>更多</summary><div class="inner-more">${navLinks(extra,'')}</div></details>`;
   header.prepend(brand,nav);
   function sync(){const hash=location.hash.slice(1)||'home';document.body.classList.toggle('marc-inner',hash!=='home');nav.querySelectorAll('a').forEach(a=>{if(a.dataset.route===hash||a.dataset.route==='notes'&&hash.startsWith('note/')||a.dataset.route==='global'&&hash.startsWith('global/'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});nav.querySelector('details').open=false;}
   addEventListener('hashchange',sync);sync();
 }else{
   document.body.classList.add('marc-static');const prefix=location.pathname.includes('/projects/')?'../':'./';const brand=document.querySelector('header .brand,header .wordmark');if(brand)brand.innerHTML=`<img src="${prefix}assets/avatar-small.webp" alt="">侯同学呀`;
   const nav=document.querySelector('header nav');if(nav){nav.innerHTML=navLinks(primary,prefix+'index.html')+`<a href="${prefix}index.html#about">关于我</a>`;}
   const contact=document.querySelector('header .nav-cta');if(contact){contact.href=prefix+'index.html#growth';contact.textContent='合作 ↗';}
   document.querySelectorAll('.page-toplink,.case-back').forEach(a=>{a.href=prefix+'index.html#'+(location.pathname.includes('/projects/')?'lab':'home');a.textContent=location.pathname.includes('/projects/')?'← 返回项目':'← 返回首页';});
 }
})();
