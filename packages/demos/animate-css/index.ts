import 'animate.css';
import { DemoModule } from '@shared';
import Custom from './src/Custom';
import Entrance from './src/Entrance';
import Exit from './src/Exit';

const module: DemoModule = {
  library: 'Animate.css',
  slug: 'animate-css',
  category: 'css',
  description: '纯 CSS 类名动画库，90+ 现成入场 / 强调 / 出场动画',
  docsUrl: 'https://animate.style',
  githubUrl: 'https://github.com/animate-css/animate.css',
  demos: [
    {
      id: 'Entrance',
      title: '入场动画集合',
      description: 'fadeInUp / bounceIn / zoomIn / flipInX / slideInLeft',
      component: Entrance,
    },
    {
      id: 'Exit',
      title: '出场动画集合',
      description: 'fadeOut / bounceOut / zoomOut / rotateOut',
      component: Exit,
    },
    {
      id: 'Custom',
      title: 'CSS 变量定制',
      description: '--animate-duration / --animate-delay / --animate-repeat',
      component: Custom,
    },
  ],
};

export default module;
