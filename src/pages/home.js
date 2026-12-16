import { chapters } from '../data/chapters.js';
import { friends, newFriends } from '../data/characters.js';
import { categories } from '../data/categories.js';
import { site, seriesPlan } from '../data/site.js';
import { stories, getStoryOfDay } from '../data/stories/index.js';
import { miniStoryCard, storyCard } from '../components/story-card.js';
import { asset } from '../utils/asset.js';
import { escapeHTML, formatDate } from '../utils/dom.js';
import { icon } from '../utils/icons.js';
import { readCount } from '../utils/storage.js';

const hero = () => `
  <section class="hero">
    <div class="hero__text">
      <p class="eyebrow"><span class="eyebrow__line"></span>${site.hero.eyebrow}</p>
      <h1 class="hero__title">${site.hero.titleA}<br /><span class="hero__name">${site.hero.titleB}</span></h1>
      <p class="hero__subtitle">${escapeHTML(site.hero.subtitle)}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#/stories/1">${icon('book')} 打开我的成长日记</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随机读一个故事</button>
      </div>
      <div class="hero__stats" aria-label="系列数据">
        <div><strong>${site.storyCount}</strong><span>篇成长日记</span></div>
        <div><strong>${site.chapterCount}</strong><span>个故事章节</span></div>
        <div><strong>${site.friendCount}</strong><span>个好朋友</span></div>
      </div>
      <div class="hero__progress">
        <div class="hero__progress-head">
          <span>我的阅读足迹</span>
          <span><strong data-read-count>${readCount()}</strong> / ${stories.length}</span>
        </div>
        <div class="progress-track"><span class="progress-bar" data-read-bar style="width:${(readCount() / stories.length) * 100}%"></span></div>
      </div>
    </div>

    <div class="hero__visual">
      <div class="hero__image-wrap">
        <img src="${asset('images/hero/hero.webp')}" alt="于佳宜背着书包站在三楼走廊的窗边，窗外是大樟树的树顶，秋天的光落在窗台上" width="1792" height="1024" fetchpriority="high" />
        <span class="hero__sticker hero__sticker--top">${icon('sun')} ${site.hero.stickerTop}</span>
        <span class="hero__sticker hero__sticker--bottom">${icon('clover')} ${site.hero.stickerBottom}</span>
      </div>
      <div class="hero__quote">
        ${icon('quote')}
        <p>“${escapeHTML(site.hero.quote)}”</p>
        <span>—— ${site.hero.quoteBy}</span>
      </div>
    </div>
  </section>
`;

const joyeIntro = () => {
  const joye = friends[0];
  return `
    <section class="section intro" id="joye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>日记的主人</p>
        <h2>${site.intro.heading}</h2>
        <p>${escapeHTML(site.intro.lead)}</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset(joye.image)}" alt="${escapeHTML(joye.alt)}" width="900" height="1200" loading="lazy" />
          <figcaption>于佳宜 · Joye · ${joye.age}</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${joye.color};--tag-soft:${joye.soft}">${joye.badge}</span>
          <h3>${escapeHTML(joye.tagline)}</h3>
          <p>${escapeHTML(joye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(joye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="佳宜的性格关键词">
            ${joye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(joye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(joye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/characters">认识四叶草小队和新同学 ${icon('arrowRight')}</a>
        </div>
      </div>
      <div class="hero__stats intro__meta" aria-label="这一册的时间和地点">
        ${site.intro.meta.map((item) => `<div><strong>${item.value}</strong><span>${item.label}</span></div>`).join('')}
      </div>
    </section>
  `;
};

const newFriendFeature = () => {
  const chengye = newFriends[0];
  return `
    <section class="section intro intro--reverse" id="chengye">
      <div class="section-heading">
        <p class="eyebrow"><span class="eyebrow__line"></span>这学期的新同学</p>
        <h2>一个把海装进瓶子里的男孩</h2>
        <p>他认识很多星星，认识很少的人。他的普通话说得很慢，慢到你愿意等他说完。</p>
      </div>
      <div class="intro__grid">
        <figure class="intro__portrait">
          <img src="${asset('images/scenes/cheng-ye-sand.webp')}" alt="程野的玻璃沙瓶放在窗台上，瓶里是浅金色的海沙和几枚碎贝壳，旁边是一张贴着四叶草的作业纸" width="1024" height="768" loading="lazy" />
          <figcaption>程野的沙瓶 · 从大连带来的海</figcaption>
        </figure>
        <div class="intro__copy">
          <span class="tag" style="--tag-color:${chengye.color};--tag-soft:${chengye.soft}">${chengye.badge} · ${chengye.age}</span>
          <h3>${escapeHTML(chengye.tagline)}</h3>
          <p>${escapeHTML(chengye.description)}</p>
          <blockquote class="intro__quote">
            ${icon('quote')}
            <p>“${escapeHTML(chengye.quote)}”</p>
          </blockquote>
          <ul class="trait-list" aria-label="程野的性格关键词">
            ${chengye.traits.map((trait) => `<li>${trait}</li>`).join('')}
          </ul>
          <div class="intro__facts">
            <div><span>擅长</span><p>${escapeHTML(chengye.strengths)}</p></div>
            <div><span>还在练习</span><p>${escapeHTML(chengye.weakness)}</p></div>
          </div>
          <a class="text-link" href="#/stories/2">读《从海边来的同桌》 ${icon('arrowRight')}</a>
        </div>
      </div>
    </section>
  `;
};

const characterCards = () => `
  <section class="section characters-preview">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>四叶草小队</p>
        <h2>四片叶子，和瓶子里的海</h2>
        <p>他们不一样，所以在一起的时候，世界会变大一点。</p>
      </div>
      <a class="text-link" href="#/characters">看看他们的故事 ${icon('arrowRight')}</a>
    </div>
    <div class="character-grid character-grid--five">
      ${[...friends, newFriends[0]]
        .map(
          (friend) => `
        <a class="character-card" href="#/characters" style="--character-color:${friend.color};--character-soft:${friend.soft}">
          <div class="character-card__image">
            <img src="${asset(friend.image)}" alt="${escapeHTML(friend.alt)}" width="900" height="1200" loading="lazy" />
            <span class="character-card__badge">${friend.badge}</span>
          </div>
          <div class="character-card__body">
            <h3>${friend.name}<small>${friend.age}</small></h3>
            <p>${escapeHTML(friend.tagline)}</p>
            <span class="character-card__more">${icon('arrowRight')}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const storyEntrance = () => `
  <section class="section story-entrance" id="stories">
    <div class="section-heading section-heading--split">
      <div>
        <p class="eyebrow"><span class="eyebrow__line"></span>${site.storyCount} 篇小日记</p>
        <h2>整个学期，一眼看见</h2>
        <p>从三楼的第一天，到腊八那锅很稠的粥。每一个小格子，都是一天。</p>
      </div>
      <a class="text-link" href="#/stories">进入全部故事 ${icon('arrowRight')}</a>
    </div>
    <div class="story-wall" aria-label="${site.storyCount} 篇故事快速导航">
      ${stories.map((story) => miniStoryCard(story)).join('')}
    </div>
    <div class="story-entrance__bottom">
      <div>
        <strong>从一个名字开始</strong>
        <p>如果你不知道从哪里读起，可以按顺序，也可以随手翻开一页。</p>
      </div>
      <div class="story-entrance__actions">
        <a class="button button--primary" href="#/stories/1">从第 1 篇开始</a>
        <button class="button button--ghost" type="button" data-random-story>${icon('shuffle')} 随手翻一篇</button>
      </div>
    </div>
    <div class="latest-stories">
      <div class="latest-stories__head">
        <h3>最近的三篇</h3>
        <span>期末、成绩单和结业式，都在一月的最后</span>
      </div>
      <div class="story-grid story-grid--three">
        ${stories.slice(-3).map((story) => storyCard(story)).join('')}
      </div>
    </div>
  </section>
`;

const chapterNav = () => `
  <section class="section chapters-preview" id="chapters">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>五个章节</p>
      <h2>二年级上学期，分成五段小路</h2>
      <p>每一段都有自己的天气、问题和长大一点点的地方。</p>
    </div>
    <div class="chapter-grid">
      ${chapters
        .map(
          (chapter) => `
        <a class="chapter-card" href="#/chapters/${chapter.id}" style="--chapter-color:${chapter.color};--chapter-soft:${chapter.soft}">
          <div class="chapter-card__cover">
            <img src="${asset(chapter.cover)}" alt="${escapeHTML(chapter.alt)}" width="1536" height="1024" loading="lazy" />
            <span class="chapter-card__range">${chapter.range}</span>
          </div>
          <div class="chapter-card__body">
            <div class="chapter-card__meta"><span>第 ${chapter.id} 章</span><span>${chapter.dateRange}</span></div>
            <h3>${chapter.title}</h3>
            <p>${escapeHTML(chapter.intro)}</p>
            <span class="chapter-card__theme">${chapter.theme}</span>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  </section>
`;

const recommendation = () => {
  const story = getStoryOfDay();
  const category = categories[story.category] ?? { label: '故事', color: '#8D735D', soft: '#FBF0D7' };
  return `
    <section class="section recommendation">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow"><span class="eyebrow__line"></span>今天翻到这一页</p>
          <h2>今日推荐</h2>
          <p>如果今天只读一篇，就读这个小故事吧。</p>
        </div>
        <button class="button button--ghost button--small" type="button" data-random-story>${icon('shuffle')} 换一篇</button>
      </div>
      <article class="recommend-card" style="--recommend-color:${category.color};--recommend-soft:${category.soft}">
        <a class="recommend-card__image" href="#/stories/${story.id}">
          <img src="${asset(story.cover.src)}" alt="${escapeHTML(story.cover.alt)}" width="1024" height="768" loading="lazy" />
        </a>
        <div class="recommend-card__body">
          <div class="recommend-card__meta">
            <span class="tag" style="--tag-color:${category.color};--tag-soft:${category.soft}">${category.label}</span>
            <span>第 ${story.id} 篇</span>
            <time datetime="${story.date}">${formatDate(story.date)}</time>
          </div>
          <h3><a href="#/stories/${story.id}">${escapeHTML(story.title)}</a></h3>
          <p>${escapeHTML(story.summary)}</p>
          <div class="recommend-card__actions">
            <a class="button button--primary" href="#/stories/${story.id}">${icon('book')} 读这一篇</a>
            <a class="text-link" href="#/stories">看看全部 ${icon('arrowRight')}</a>
          </div>
        </div>
      </article>
    </section>
  `;
};

const timeline = () => `
  <section class="section timeline-section">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>成长时间线</p>
      <h2>从九月的第一声铃，到一月的最后一天</h2>
      <p>一个学期不长，但足够让一个小孩记住一瓶沙子的重量，也记住自己跑完的一段路。</p>
    </div>
    <ol class="timeline">
      ${chapters
        .map(
          (chapter) => `
        <li class="timeline__item" style="--timeline-color:${chapter.color}">
          <span class="timeline__dot">${String(chapter.id).padStart(2, '0')}</span>
          <div class="timeline__content">
            <span class="timeline__date">${chapter.dateRange}</span>
            <h3><a href="#/chapters/${chapter.id}">${chapter.title}</a></h3>
            <p>${chapter.theme}</p>
            <span class="timeline__range">第 ${chapter.range} 篇</span>
          </div>
        </li>
      `
        )
        .join('')}
    </ol>
  </section>
`;

const twoWorlds = () => `
  <section class="section two-worlds">
    <div class="section-heading">
      <p class="eyebrow"><span class="eyebrow__line"></span>两个小世界</p>
      <h2>家里和学校，各有一半的故事</h2>
      <p>家里的灯常常亮到很晚，学校的窗常常开着；一边是抄在纸片上的口诀，一边是贴在黑板角落的小问号。</p>
    </div>
    <div class="world-grid">
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/winter-window.webp')}" alt="冬夜的厨房门口，一张写着乘法口诀的纸贴在门上，灯把纸边照成暖黄色" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#B98A3E;--tag-soft:#FBF0D7">在家里</span>
          <h3>一张贴歪了的口诀纸，一盏等我写完的灯</h3>
          <p>奶奶不认字，却把九九乘法口诀一笔一笔抄在硬纸片上，贴在厨房门后，说“饭前念两遍”。妈妈换到社区食堂上半天班，围裙上带着葱花味回来，第一句话总是问“口诀背到几了”。爸爸把“三排四”和“四排三”画成格子，贴在书桌前。</p>
          <a class="text-link" href="#/stories/5">读《三七二十一，还是三七二十》 ${icon('arrowRight')}</a>
        </div>
      </article>
      <article class="world-card">
        <div class="world-card__image">
          <img src="${asset('images/scenes/classroom-third-floor.webp')}" alt="三楼靠窗的教室，第三排的课桌上放着课本和一只玻璃沙瓶，窗外是大樟树的树顶" width="1024" height="768" loading="lazy" />
        </div>
        <div class="world-card__body">
          <span class="tag" style="--tag-color:#5F7A57;--tag-soft:#EDF2E8">在学校</span>
          <h3>一扇看得见树顶的窗，一块不肯擦的黑板</h3>
          <p>教室搬到三楼，窗台高了一截，要踮脚才看得见操场。吴老师从不擦掉写错的答案，只在旁边画一个小小的问号，说“错的地方，最有话要说”。程野的沙瓶放在两张桌子中间，谁都没有碰倒过它——一次也没有。</p>
          <a class="text-link" href="#/stories/1">读《三楼，靠窗的第三排》 ${icon('arrowRight')}</a>
        </div>
      </article>
    </div>
  </section>
`;

const philosophy = () => `
  <section class="section philosophy">
    <div class="philosophy__intro">
      <p class="eyebrow"><span class="eyebrow__line"></span>创作手记</p>
      <h2>我们想写的，不是“完美小孩”</h2>
      <p>佳宜会背不下口诀，会在运动会上跑最后一名，会因为一句“你怎么这么慢”生一整天的气。二年级的她比一年级多了一点点力气，也多了一点点心事。故事不急着讲道理，只把一天认真记录下来。</p>
      <a class="text-link" href="#/about">读完整的创作手记 ${icon('arrowRight')}</a>
    </div>
    <div class="principles">
      <article class="principle-card">
        <span class="principle-card__icon">${icon('clover')}</span>
        <h3>原创的人物与世界</h3>
        <p>青禾小学、二（3）班、四叶草小队和从大连来的程野，都是为这个系列独立创作的角色与场景。不复制、不仿写任何已有儿童文学的人物关系、语言和插画。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('leaf')}</span>
        <h3>从真实的小事出发</h3>
        <p>一道空着的题、一只没送出去的沙瓶、一句说错的玩笑。成长很少发生在惊天动地的大事里，更多时候，它藏在一次课间和一句对不起里。</p>
      </article>
      <article class="principle-card">
        <span class="principle-card__icon">${icon('book')}</span>
        <h3>给亲子共读留一把椅子</h3>
        <p>每篇故事后面有两个问题，不是考试，而是聊天的入口。参考答案只是大人的扶手，孩子自己的回答，才是故事的另一半。</p>
      </article>
    </div>
    <div class="series-strip">
      <div class="series-strip__text">
        <strong>${site.seriesNote}</strong>
        <p>目前完整发布的是 G1-S1、G1-S2 与 G2-S1。其余学期只做规划，不提前用大纲或占位故事冒充正文。</p>
      </div>
      <div class="series-strip__pills">
        ${seriesPlan
          .map(
            (semester) => `<span class="series-pill ${semester.status === 'done' ? 'is-done' : ''}">${semester.code}${semester.status === 'done' ? ' · 已完成' : ''}</span>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

export const homePage = {
  title: '',
  description: site.description,
  render: () => `
    <div class="page page--home">
      ${hero()}
      <div class="page-shell">
        ${joyeIntro()}
        ${newFriendFeature()}
        ${characterCards()}
        ${storyEntrance()}
        ${chapterNav()}
        ${recommendation()}
        ${timeline()}
        ${twoWorlds()}
        ${philosophy()}
      </div>
    </div>
  `
};
