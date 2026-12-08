import { DemoModule } from '@shared';
import CustomAnimations from './src/CustomAnimations';
import DirectionalAnimations from './src/DirectionalAnimations';
import FadeAnimations from './src/FadeAnimations';

const module: DemoModule = {
  library: 'AOS',
  slug: 'aos',
  category: 'scroll',
  description:
    'Animate On Scroll — 声明式 data 属性驱动的滚动入场动画',
  docsUrl: 'https://michalsnik.github.io/aos/',
  githubUrl: 'https://github.com/michalsnik/aos',
  demos: [
    {
      id: 'FadeAnimations',
      title: '淡入动画',
      description: 'fade / zoom / flip 基础动画集',
      component: FadeAnimations,
    },
    {
      id: 'DirectionalAnimations',
      title: '方向动画',
      description: '左右滑入 + delay 交错',
      component: DirectionalAnimations,
    },
    {
      id: 'CustomAnimations',
      title: '自定义参数',
      description: 'duration / easing / anchor-placement',
      component: CustomAnimations,
    },
  ],
};

export default module;
