import { DemoModule } from '@shared';
import Basic from './src/Basic';
import InView from './src/InView';
import Spring from './src/Spring';
import Stagger from './src/Stagger';

const module: DemoModule = {
  library: 'Motion (One)',
  slug: 'motion',
  category: 'js',
  description: 'Framer Motion 作者出品的原生 JS 动画引擎，4KB 起步',
  docsUrl: 'https://motion.dev/docs/javascript-animation-api',
  githubUrl: 'https://github.com/motiondivision/motion',
  demos: [
    {
      id: 'Basic',
      title: 'animate 基础补间',
      description: '原生 DOM 元素属性动画',
      component: Basic,
    },
    {
      id: 'Stagger',
      title: 'stagger 交错编排',
      description: '批量元素波浪式入场',
      component: Stagger,
    },
    {
      id: 'InView',
      title: 'inView 滚动可见触发',
      description: 'IntersectionObserver 联动动画',
      component: InView,
    },
    {
      id: 'Spring',
      title: 'spring 弹性动画',
      description: 'type=spring 物理缓动',
      component: Spring,
    },
  ],
};

export default module;
