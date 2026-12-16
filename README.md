# joye-g1s2

《佳宜时光》一年级下学期（G1-S2），35 篇原创儿童校园成长故事。骨架来自 joye-g1s1。

## 这一册讲什么

- 开学换座位，佳宜坐到了第三排靠窗，认识了新同桌许清和。
- 奶奶辅导不了作业，妈妈辞掉万达商场「琦王花生」销售员的工作，在家做饭、辅导作业、督促练琴。
- 这学期要考钢琴三级，每天二十分钟的琴声成了家里新的钟。
- 奶奶从楼上邻居那儿拿了些手工活：给发夹发卡做装饰、打蝴蝶结。放学后佳宜常去帮忙。
- 每天还是奶奶接送佳宜；爷爷上白班，晚上七点到家，常常陪佳宜下棋、散步、玩。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5174
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4174
```
