import { DemoModule } from '@shared';
import BasicTween from './src/BasicTween';
import FlipDemo from './src/Flip';
import ScrollTriggerDemo from './src/ScrollTrigger';
import Stagger from './src/Stagger';
import Timeline from './src/Timeline';

const module: DemoModule = {
  library: 'GSAP',
  slug: 'gsap',
  category: 'js',
  description: '业界最强通用动画引擎，支持任意属性补间与插件扩展',
  docsUrl: 'https://gsap.com/docs/',
  githubUrl: 'https://github.com/greensock/GSAP',
  demos: [
    {
      id: 'BasicTween',
      title: '基础补间',
      description: 'gsap.to / from / fromTo',
      component: BasicTween,
    },
    {
      id: 'Timeline',
      title: '时间轴编排',
      description: '多动画序列化与并行控制',
      component: Timeline,
    },
    {
      id: 'ScrollTrigger',
      title: '滚动触发',
      description: 'ScrollTrigger 联动滚动位置',
      component: ScrollTriggerDemo,
    },
    {
      id: 'Flip',
      title: 'FLIP 动画',
      description: '状态切换时自动补间位置变化',
      component: FlipDemo,
    },
    {
      id: 'Stagger',
      title: '交错动画',
      description: '批量元素波浪式入场',
      component: Stagger,
    },
  ],
};

export default module;
