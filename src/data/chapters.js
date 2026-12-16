export const chapters = [
  {
    id: 1,
    title: '三楼，靠窗的第三排',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '9 月',
    theme: '新教室、新同桌，和一个从海边来的人',
    intro:
      '二年级的教室搬到了三楼，窗子正对着大樟树的树顶。开学第二个星期，班里来了一个从大连来的转学生，书包侧袋里插着一只玻璃沙瓶。我的座位换到了靠窗第三排，抬头就能看见风把树梢吹歪一点点。',
    cover: 'images/chapters/chapter-1.webp',
    alt: '初秋的三楼教室，佳宜坐在靠窗第三排，窗外正是大樟树的树顶，第一排站着一个背着书包的陌生男孩',
    color: '#B98A3E',
    soft: '#FBF0D7'
  },
  {
    id: 2,
    title: '秋天的两场大事',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '10 月',
    theme: '一次秋游，一次运动会',
    intro:
      '十月像被谁按了快进键：先是国庆的红旗，再是秋游的分组纸，然后是运动会报名表在班里传了一圈。我报了那个没人肯报的项目。比赛那天我跑了最后一名，可是终点线，是靠自己一步一步跑到的。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '秋天的操场上，一条红色的终点线拉在风里，佳宜低着头往前跑，跑道边落满了黄叶',
    color: '#B56C67',
    soft: '#FAE8E5'
  },
  {
    id: 3,
    title: '立冬以后的灯',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '11 月',
    theme: '期中、选举，和一盏亮到很晚的灯',
    intro:
      '立冬那天，妈妈从商场换到了社区食堂上半天班，回家时身上带着葱花味。乘法口诀抄在一张纸上，贴在厨房门后。期中考试有一道题我空着，班干部选举我投了自己一票，程野在阳台上认出了第一颗星。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '初冬的厨房门口，一张手写的乘法口诀纸贴在门上，灯从厨房里漏出来，把纸边照成暖黄色',
    color: '#5F7A57',
    soft: '#EDF2E8'
  },
  {
    id: 4,
    title: '冬天的合唱',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '12 月',
    theme: '一支歌、一场雪和一只沙瓶',
    intro:
      '十二月，全班要站在台上唱一支歌。我站在第二排最边上，程野站在我旁边。大雪那天他发烧了，冬至的饺子在锅里翻滚，元旦的气球顶到了天花板。灯光亮起来的时候，我忽然不记得害怕了。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '冬日的礼堂舞台，暖黄灯光亮起，一群二年级孩子站成两排唱歌，台下是黑压压的观众',
    color: '#4F7FA6',
    soft: '#E8F1F8'
  },
  {
    id: 5,
    title: '二年级，再见',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '1 月',
    theme: '把一整个秋天和冬天装进书包',
    intro:
      '腊八那天，奶奶熬了一锅很稠的粥。复习、考试、成绩单，然后是结业式。程野说他寒假要回大连，看看海还认不认得他。放假第一天的早上，我把这学期的日记从头翻到尾，发现自己写过的最多的一句话是“我又试了一次”。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '冬日的窗台，日记本摊开着，旁边放着一只沙瓶和一枝干了的樟树叶，窗外天很蓝',
    color: '#5E8B7D',
    soft: '#E9F2EF'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
