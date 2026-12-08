import { DemoModule } from '@shared';
import BasicAnimation from './src/BasicAnimation';
import Stagger from './src/Stagger';
import SVGDraw from './src/SVGDraw';
import Timeline from './src/Timeline';

const module: DemoModule = {
  library: 'Anime.js',
  slug: 'animejs',
  category: 'js',
  description: '轻量时间线动画引擎，简洁 API 与 SVG 路径动画强项',
  docsUrl: 'https://animejs.com/documentation/',
  githubUrl: 'https://github.com/juliangarnier/anime',
  demos: [
    {
      id: 'BasicAnimation',
      title: '基础属性动画',
      description: '多属性同时补间 + loop',
      component: BasicAnimation,
    },
    {
      id: 'Stagger',
      title: '网格交错',
      description: 'anime.stagger 按网格距离错开',
      component: Stagger,
    },
    {
      id: 'SVGDraw',
      title: 'SVG 描边',
      description: 'strokeDashoffset 路径绘制动画',
      component: SVGDraw,
    },
    {
      id: 'Timeline',
      title: '时间线编排',
      description: 'anime.timeline 序列化',
      component: Timeline,
    },
  ],
};

export default module;
