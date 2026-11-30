// Home-only view. The existing router continues to own all hash pages.
const heading = (title, href, label) => `<div class="folio-heading"><h2>${title}</h2><a href="${href}">${label} →</a></div>`;
const work = (image,title,category,href) => `<a class="work" href="${href}"><div class="work-art"><img src="assets/${image}" alt=""></div><small>${category}</small><h3>${title}</h3></a>`;
function homeSections(){
 const english=site.notes.find(n=>n.slug==='english'), market=site.notes.find(n=>n.slug==='xianyu');
 return `<div class="folio"><nav class="ai-nav"><a href="#home"><b>侯同学呀</b> · AI LAB</a><div><a href="/products/">作品</a><a href="#notes">文章</a><a href="#books">资源</a><a href="#about">关于我</a></div></nav>
        <section class="container-main px-5 sm:px-8 pt-8 pb-14">
          <div class="grid lg:grid-cols-12 gap-4">
            <!-- Main Identity + Interactive AI Prompt Console (8 cols) -->
            <div class="lg:col-span-8 bento-card p-6 sm:p-9 flex flex-col justify-between gap-7">
              <div class="space-y-5">
                <div class="flex items-center justify-between flex-wrap gap-3">
                  <div class="flex items-center gap-3">
                    <img src="assets/avatar.jpg" alt="" class="w-12 h-12 rounded-2xl">
                    <div>
                      <div class="font-semibold text-slate-900">侯同学呀</div>
                      <div class="text-xs font-mono-tech text-slate-500">AI LAB · DIGITAL STUDIO</div>
                    </div>
                  </div>
                  <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono-tech bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    CREATING WITH AI
                  </span>
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div class="space-y-3 flex-1 min-w-0">
                    <div class="inline-flex items-center gap-2 text-lg sm:text-xl text-sky-600 font-hand">
                      <span>Handcrafted · 亲手打磨</span>
                    </div>
                    <h1 class="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.14] text-gradient-ai font-pixel">
                      你好，我是侯同学
                    </h1>
                    <p class="text-base sm:text-lg text-sky-700 font-medium">
                      研究商业，探索 AI，做点自己的产品。
                    </p>
                    <p class="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
                      8年互联网广告营销经验。平时喜欢研究互联网上各种有意思的产品和商业模式，也会用 AI 开发一些自己想用的工具。这里记录我的研究、作品和实践过程。
                    </p>
                  </div>

                  <!-- Borderless Enlarged Pixel Character -->
                  <div class="shrink-0 flex items-center justify-center self-start sm:self-center">
                    <svg width="144" height="144" viewBox="0 0 16 16" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg" aria-label="像素小人" class="hover:scale-105 transition-transform">
                      <rect x="4" y="1" width="8" height="2" fill="#0F172A"/>
                      <rect x="3" y="2" width="10" height="2" fill="#0F172A"/>
                      <rect x="3" y="4" width="2" height="2" fill="#0F172A"/>
                      <rect x="11" y="4" width="2" height="2" fill="#0F172A"/>
                      <rect x="5" y="4" width="6" height="5" fill="#FDE6C4"/>
                      <rect x="4" y="5" width="1" height="3" fill="#FDE6C4"/>
                      <rect x="11" y="5" width="1" height="3" fill="#FDE6C4"/>
                      <rect x="4" y="5" width="3" height="2" fill="#0EA5E9"/>
                      <rect x="9" y="5" width="3" height="2" fill="#0EA5E9"/>
                      <rect x="7" y="5" width="2" height="1" fill="#0F172A"/>
                      <rect x="5" y="5" width="1" height="1" fill="#E0F2FE"/>
                      <rect x="10" y="5" width="1" height="1" fill="#E0F2FE"/>
                      <rect x="7" y="8" width="2" height="1" fill="#D97757"/>
                      <rect x="4" y="9" width="8" height="5" fill="#0F172A"/>
                      <rect x="6" y="9" width="4" height="5" fill="#10B981"/>
                      <rect x="3" y="10" width="1" height="4" fill="#0F172A"/>
                      <rect x="12" y="10" width="1" height="4" fill="#0F172A"/>
                      <rect x="2" y="13" width="2" height="2" fill="#FDE6C4"/>
                      <rect x="12" y="13" width="2" height="2" fill="#FDE6C4"/>
                      <rect x="13" y="10" width="1" height="1" fill="#38BDF8"/>
                      <rect x="14" y="9" width="1" height="1" fill="#34D399"/>
                    </svg>
                  </div>
                </div>
              </div>

              <!-- Interactive AI Studio Prompt Bar -->
              <div class="space-y-3 pt-2">
                <form id="hero-ai-form" class="flex items-center gap-2 p-1.5 rounded-xl bg-slate-50 border border-slate-200/90 focus-within:border-sky-400 focus-within:bg-white transition-all">
                  
                  <input aria-label="搜索工作室内容" id="hero-ai-input" type="text" placeholder="搜索工作室：产品、文章、商业机会…" class="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none py-1.5" />
                  <button type="submit" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold btn-ai-primary shrink-0">探索</button>
                </form>
                <div id="hero-ai-reply" class="hidden p-3 rounded-xl bg-sky-50/60 border border-sky-200/70"></div>
                <div class="flex flex-wrap items-center gap-2 text-xs">
                  <button type="button" onclick="location.href='/products/'" class="px-4 py-2 btn-ai-primary inline-flex items-center gap-1.5">
                    <span>查看作品</span>
                    
                  </button>
                  <button type="button" onclick="location.hash='notes'" class="px-4 py-2 btn-ai-ghost inline-flex items-center gap-1.5">
                    <span>阅读文章</span>
                  </button>
                  <button type="button" onclick="location.href='projects/opportunity-radar.html'" class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors">✦ 机会雷达</button>
                  <button type="button" onclick="location.href='/products/build-a-business/'" class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors">✦ 原创电子书</button>
                </div>
              </div>
            </div>

            <!-- Right Spatial Bento Column (4 cols) -->
            <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <!-- AI Lab Pipeline Node -->
              <div class="bento-card p-5 flex flex-col justify-between gap-4">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-mono-tech text-slate-500">AI WORKFLOW NODE</span>
                  <span class="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-sky-50 text-sky-700 border border-sky-200">ACTIVE</span>
                </div>
                <div class="space-y-2.5">
                  <div class="flex items-center gap-2.5 text-xs text-slate-700 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/70">
                    <span class="w-2 h-2 rounded-full bg-sky-500"></span>
                    <span>商业需求洞察 &amp; 数据清洗</span>
                  </div>
                  <div class="flex items-center gap-2.5 text-xs text-slate-700 bg-slate-50/80 p-2.5 rounded-xl border border-slate-200/70">
                    <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span>AI 辅助原型与独立产品交付</span>
                  </div>
                </div>
              </div>

              <!-- Flagship Manual Quick Card -->
              <a href="/products/build-a-business/" class="bento-card bento-hover p-5 cursor-pointer group flex items-center gap-4">
                <img class="w-[72px] shrink-0 rounded" src="assets/book-build-a-business.webp" alt="电子书封面"><div class="space-y-1.5 min-w-0 flex-1">
                  <span class="text-[10px] font-mono-tech text-sky-600 font-medium tracking-wide">FLAGSHIP BOOK</span>
                  <div class="text-[13.5px] font-semibold text-slate-900 leading-snug">《造一门生意：从想法到第一笔收入》</div>
                  <div class="text-xs text-slate-500">PDF / EPUB · 查看目录 →</div>
                </div>
              </a>
            </div>
          </div>
        </section>
 <section>${heading('精选作品','/lab/','看实验室')}<div class="works">${[english,market].filter(Boolean).map(n=>work(n.image,n.title,n.category,'#note/'+n.slug)).join('')}</div></section>
 <section>${heading('AI 工具与数字商品','/products/','全部产品')}<div class="rows">${site.catalog.map(p=>`<a href="/products/${p.slug}/"><b>${p.name}</b><span>${p.price}　↗</span></a>`).join('')}</div></section>
 <section>${heading('最新图文文章','#notes','文章与研究')}<div class="rows">${[featuredArticle,...site.notes].map(n=>`<a href="${n.href||'#note/'+n.slug}"><img loading="lazy" src="assets/${n.thumbnail||n.image}" alt=""><b>${n.title}</b><span>${n.category}</span></a>`).join('')}</div></section>
 <section>${heading('最近视频','#videos','视频')}<div class="marc-video"><a class="marc-media" href="${featuredVideo.href}" aria-label="在抖音播放"><img loading="lazy" src="assets/${featuredVideo.image}" alt=""><span class="video-play" aria-hidden="true">▶</span></a><div><small>抖音</small><h3>${featuredVideo.title}</h3><a href="${featuredVideo.href}">前往观看 ↗</a><p><a href="/products/demand-validation/?entry=home_video">配套需求验证表 →</a></p></div></div></section>
 <section>${heading('书籍与资料','#books','书架')}<div class="shelf"><img loading="lazy" src="assets/${featuredBook.image}" alt="书封"><div><h3>${featuredBook.title}</h3><p>${featuredBook.description}</p>${featuredBook.downloads.map(d=>`<a class="file" href="${d.href}" download>${d.label} ↓</a>`).join('')}</div></div></section>
 <section>${heading('商业服务','#growth','合作方式')}<div class="rows">${site.content.services.map(({title:t,description:d})=>`<a href="#growth"><b>${t}</b><span>${d}</span></a>`).join('')}</div></section>
 <footer><a href="#about">关于侯同学呀</a><a href="https://x.com/LaohouGrowth">X ↗</a><a href="https://github.com/2224878257-pixel">GitHub ↗</a></footer></div>`;
}
function presentHome(){const home=!location.hash||location.hash==='#home';document.body.classList.toggle('marc-home',home);if(home)document.getElementById('content').innerHTML=homeSections();}
window.addEventListener('hashchange',presentHome);presentHome();
document.addEventListener('submit',event=>{
 if(event.target.id!=='hero-ai-form')return;
 event.preventDefault();
 const term=document.getElementById('hero-ai-input').value.trim();
 search();
 const input=document.getElementById('query');
 input.value=term;
 input.dispatchEvent(new Event('input'));
});
