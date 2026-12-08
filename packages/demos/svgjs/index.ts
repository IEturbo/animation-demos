import { DemoModule } from '@shared';
import Draw from './src/Draw';
import Interaction from './src/Interaction';
import PathMorph from './src/PathMorph';
import TimelineDemo from './src/Timeline';

const module: DemoModule = {
  library: 'SVG.js',
  slug: 'svgjs',
  category: 'svg',
  description: '轻量的 SVG DOM 操作 + 内置 Runner / Timeline 动画',
  docsUrl: 'https://svgjs.dev/docs/3.2/',
  githubUrl: 'https://github.com/svgdotjs/svg.js',
  demos: [
    {
      id: 'Draw',
      title: '基本图形 + animate',
      description: 'rect / circle / polygon 属性补间',
      component: Draw,
    },
    {
      id: 'PathMorph',
      title: 'Path 形变',
      description: '同节点数 d 属性来回补间',
      component: PathMorph,
    },
    {
      id: 'Timeline',
      title: 'Timeline 编排',
      description: '多个元素共享 timeline，统一 play / pause',
      component: TimelineDemo,
    },
    {
      id: 'Interaction',
      title: '事件交互',
      description: 'click / mouseover 触发属性变化',
      component: Interaction,
    },
  ],
};

export default module;
