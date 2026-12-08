# Animation Demos Showcase

系统性地展示主流开源动画库核心能力的演示集合。每个库提供 3~5 个精选 demo，采用「代码 + 实时预览」并排布局，作为动画技术选型与参考。

[English](./README_en.md)

## 技术栈

- React 18 + TypeScript + Vite
- pnpm workspace monorepo
- Hash 路由（react-router-dom v6 HashRouter）
- prism-react-renderer（代码高亮）
- CSS Variables 主题（无重型 UI 框架依赖）

## 快速开始

```bash
pnpm install          # 安装全部 workspace 依赖
pnpm dev              # 启动主站（默认 http://localhost:5173）
pnpm build            # 类型检查 + 构建主站到 packages/site/dist
```

所有 demo 都通过主站聚合渲染，直接访问对应路由即可，例如：

```
http://localhost:5173/#/library/gsap/ScrollTrigger
http://localhost:5173/#/library/react-spring/UseSpring
```

## 项目结构

```
animation-demos/
├── pnpm-workspace.yaml
├── package.json                 # 根 workspace 脚本
├── tsconfig.base.json           # 共享 TS 配置（含 @shared / @demos/* 路径映射）
├── scripts/
│   └── create-demo.ts           # 新库脚手架生成脚本
└── packages/
    ├── shared/                  # 公共层：类型契约 + UI 组件 + 主题
    │   ├── types.ts             # DemoModule / DemoDef / CategoryKey
    │   ├── components/          # DemoLayout / CodePanel / PreviewPanel 等
    │   └── styles/base.css      # CSS Variables 主题
    ├── site/                    # 主站应用（聚合所有 demo）
    │   └── src/
    │       ├── registry.ts      # 所有 DemoModule 静态注册表
    │       ├── categories.ts    # 11 个分类定义
    │       ├── route/           # Hash 路由集中配置
    │       ├── pages/           # Home / Category / Library / DemoView
    │       └── utils/getDemoSource.ts  # 构建期收集 demo 源码字符串
    └── demos/                   # 每个动画库一个独立 package
        ├── framer-motion/
        ├── gsap/
        ├── animejs/
        ├── lottie/
        ├── aos/
        ├── react-spring/
        ├── react-transition-group/
        ├── motion/
        ├── animate-css/
        └── svgjs/
```

## 已覆盖的库

| 分类 | 库 | demo 数 | 核心展示点 |
|------|----|---------|-----------|
| React 动画 | Framer Motion | 5 | 进出场、layout 动画、手势、交错、共享布局 |
| React 动画 | React Spring | 5 | useSpring / useSprings / useTrail / useTransition / useChain |
| React 动画 | React Transition Group | 4 | CSSTransition、折叠、列表过渡、SwitchTransition |
| JS 动画引擎 | GSAP | 5 | 补间、时间轴、ScrollTrigger、Flip、交错 |
| JS 动画引擎 | Anime.js | 4 | 基础动画、交错、SVG 描边、时间轴 |
| JS 动画引擎 | Motion (One) | 4 | animate / stagger / inView / spring 原生 API |
| CSS 动画 | Animate.css | 3 | 入场、出场、CSS 变量定制 |
| SVG 动画 | SVG.js | 4 | 图形绘制、Path 形变、Timeline、事件交互 |
| 矢量动画 | Lottie | 3 | JSON 动画渲染、播放控制、动态加载 |
| 滚动动画 | AOS | 3 | 淡入、方向动画、自定义参数 |

分类体系共 11 类（react / js / css / svg / vector / canvas / scroll / physics / text / data / native），当前已覆盖 7 类，canvas、physics、text、data、native 留待后续批次。

## 各库功能与侧重点

### React 动画

**Framer Motion** — React 生态最主流的声明式动画库，基于弹簧物理模型。
- 功能：`motion.*` 组件直接写 `initial / animate / exit`；`AnimatePresence` 处理卸载动画；`layout` 属性自动补间尺寸/位置变化（内置 FLIP）；`whileHover / whileTap / drag` 手势；`variants` 做编排与交错。
- 侧重点：开发体验与「声明式 + 魔法般的 layout 动画」，几乎不用手动测量 DOM。
- 本项目 demo：进出场、Layout 动画、手势交互、交错编排、共享布局过渡。

**React Spring** — 以弹簧物理为核心、与渲染循环深度整合的 React 动画库。
- 功能：`useSpring`（单元素）、`useSprings`（批量）、`useTrail`（拖尾链式）、`useTransition`（进出场）、`useChain`（多个 spring 串联）；通过 `api.start / pause / resume / stop` 命令式控制。
- 侧重点：所有运动都由物理参数（tension / friction / mass）驱动，落点自然、可打断续接，不依赖关键帧时长。
- 本项目 demo：覆盖上述 5 个核心 hook。

**React Transition Group** — React 官方早期的过渡方案，本质是「生命周期 className 状态机」。
- 功能：`CSSTransition` 在 enter / entering / entered / exit / exiting / exited 各阶段挂不同 class；`TransitionGroup` 管理列表；`SwitchTransition` 控制新旧视图切换模式（out-in / in-out）；也可用 `onEnter` 等回调直接操作 DOM 尺寸。
- 侧重点：自身不做插值计算，动画完全交给 CSS transition，库只负责状态切换，体积极小、心智负担低。
- 本项目 demo：淡入淡出、折叠面板、列表增删、视图切换。

### JS 动画引擎

**GSAP** — 业界最强的通用动画引擎，几乎能对任意对象/属性做补间。
- 功能：`gsap.to / from / fromTo` 基础补间；`timeline` 做序列化与并行编排；插件生态丰富——`ScrollTrigger`（滚动联动）、`Flip`（布局切换自动补间）、`Draggable`、`TextPlugin` 等；`stagger` 批量交错。
- 侧重点：能力上限与精确控制（时间轴、缓动、插件），适合复杂商业级动画；核心免费、部分高级插件曾转会员制。
- 本项目 demo：基础补间、时间轴、ScrollTrigger、Flip、交错。

**Anime.js** — 轻量、API 简洁的通用补间库。
- 功能：`anime({ targets, ...props })` 一个函数搞定 CSS / transform / SVG / DOM 属性 / 普通对象数值补间；`stagger` 交错；`timeline` 编排；对 SVG 描边（stroke-dashoffset）与路径支持友好。
- 侧重点：小体积 + 低上手成本，用声明式的 `targets` 选择器批量驱动，适合中小型交互与 SVG 动画。
- 本项目 demo：基础动画、交错、SVG 描边、时间轴。

**Motion (One)** — Framer Motion 作者出品的原生 JS 动画引擎，主打「小体积 + 高性能」。
- 功能：`animate(el, keyframes, options)` 直接对 DOM 元素补间；`stagger` 交错延迟；`inView`（IntersectionObserver 触发）、`scroll`（滚动进度）；`spring` 物理缓动；尽量走浏览器原生 WAAPI。
- 侧重点：无框架依赖、按需 tree-shake、包体小（最小约 4KB），把 Framer Motion 的能力下沉到 vanilla JS。
- 本项目 demo：animate 基础、stagger、inView、spring。

### CSS 动画

**Animate.css** — 纯 CSS 类名动画库，无需任何 JS。
- 功能：内置 90+ 现成动画（attention seekers / entrances / exits），加 `animate__animated` + `animate__<name>` 两个类即可播放；通过 CSS 变量 `--animate-duration / --animate-delay / --animate-repeat` 定制。
- 侧重点：开箱即用、零逻辑，靠类名增删驱动，适合快速给页面加入场/强调效果。
- 本项目 demo：入场集合、出场集合、CSS 变量定制。

### SVG 动画

**SVG.js** — 轻量但完整的 SVG DOM 操作库，自带动画 Runner / Timeline。
- 功能：链式 API 创建并操作 rect / circle / path / polygon 等元素；`.animate()` 返回 Runner 做属性/位移/尺寸补间，`.loop()` 循环；`draw.timeline()` 让多元素共享时间轴统一 play/pause/stop；元素级 `on / off` 事件。
- 侧重点：把「SVG 结构操作」与「SVG 动画」合在一套链式 API 里，适合程序化生成与动效结合的图形。
- 本项目 demo：基本图形+animate、Path 形变、Timeline 编排、事件交互。

### 矢量动画

**Lottie** — 渲染 After Effects 导出的 JSON 动画。
- 功能：`lottie.loadAnimation({ animationData | path })` 播放设计师产出的矢量动画；提供 `play / pause / stop / setSpeed / goToAndStop` 等播放控制；支持动态切换数据源。
- 侧重点：用极小的 JSON 承载高质量、复杂的设计师动画，跨端一致渲染，替代 GIF/视频；动画本身由设计工具产出而非代码编写。
- 本项目 demo：基础播放、播放控制、动态加载。

### 滚动动画

**AOS (Animate On Scroll)** — 声明式滚动入场动画库。
- 功能：在元素上加 `data-aos="fade-up"` 等属性即得滚动入场效果；`data-aos-delay / data-aos-duration / data-aos-anchor-placement` 微调；`AOS.init / refresh / refreshHard` 控制。
- 侧重点：「零代码、纯属性」实现滚动触发的入场动画，配置项集中在 duration / easing / offset / anchor-placement；注意 2.3.x 仅监听窗口滚动，容器内滚动需 `refreshHard` 重算。
- 本项目 demo：淡入动画、方向动画、自定义参数。

## 接口契约

每个 demo package 的 `index.ts` 必须默认导出一个符合 `DemoModule` 的对象：

```typescript
export interface DemoModule {
  library: string;    // UI 显示名，可含空格标点（如 "Framer Motion"）
  slug: string;       // URL/目录 slug，必须与包目录名严格一致（如 "framer-motion"）
  category: CategoryKey;
  description: string;
  docsUrl: string;
  githubUrl: string;
  demos: DemoDef[];   // 3~5 个精选 demo
}

export interface DemoDef {
  id: string;         // PascalCase，且等于源文件名（不含扩展），用于源码 glob 匹配
  title: string;
  description: string;
  component: React.ComponentType;
}
```

主站通过 [registry.ts](packages/site/src/registry.ts) 静态注册各模块，[getDemoSource.ts](packages/site/src/utils/getDemoSource.ts) 在构建期用 `import.meta.glob` 收集 demo 源文件字符串，无需手工维护代码文本。

## 新增一个库

```bash
pnpm new-demo pixijs canvas PixiJS
# 生成 packages/demos/pixijs/{package.json,tsconfig.json,index.ts,src/Example.tsx}
```

然后：

1. 在 `packages/demos/<name>/package.json` 的 `dependencies` 里加入动画库本体；
2. 替换 `src/` 下的示例组件为真实 demo；
3. 在 `packages/site/src/registry.ts` 里 `import` 并追加到 `allModules` 数组；
4. `pnpm install && pnpm dev` 验证。

## 开发约定

- **编码**：所有源文件 UTF-8（无 BOM）+ CRLF 换行；`create-demo.ts` 生成时已强制 CRLF。
- **命名**：`DemoModule.slug` == 包目录名；`DemoDef.id` == 组件文件名（PascalCase）。二者共同支撑源码 glob 匹配，不一致会导致代码面板显示 "Source not found"。
- **副作用清理**：demo 组件在 `useEffect` cleanup 中必须释放动画/定时器/观察者等副作用，避免切换 demo 后旧动画仍在运行。特别注意动画库的坑：
  - react-spring v9 的 `SpringRef.start()` 返回 `AsyncResult[]`（数组，非 Promise），不要 `await` 它写循环，用内置 `loop` 属性；
  - svg.js v3 一次性动画结束后 `runner.timeline()` 会返回 `null`，cleanup 里用 `runner.timeline()?.stop()`。

## 路由

```
/#/                          首页（分类概览网格）
/#/category/:category        该分类下的库列表
/#/library/:library          某库的 demo 列表
/#/library/:library/:demoId  某 demo 详情（代码 + 预览）
```

集中定义在 [packages/site/src/route](packages/site/src/route)。

## 说明

- 纯客户端渲染，无 SSR。
- demo package 通过 Vite 的 `@demos/*` 别名解析，无需逐个在 site/package.json 声明依赖。
- 主题通过 CSS Variables 提供亮/暗两套，见 [packages/shared/styles/base.css](packages/shared/styles/base.css)。
