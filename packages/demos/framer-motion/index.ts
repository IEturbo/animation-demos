import { DemoModule } from '@shared';
import FadeIn from './src/FadeIn';
import Gestures from './src/Gestures';
import Layout from './src/Layout';
import SharedLayout from './src/SharedLayout';
import Stagger from './src/Stagger';

const module: DemoModule = {
  library: 'Framer Motion',
  slug: 'framer-motion',
  category: 'react',
  description: 'React 生态最流行的声明式动画库，基于弹簧物理模型',
  docsUrl: 'https://motion.dev/docs/react',
  githubUrl: 'https://github.com/framer/motion',
  demos: [
    {
      id: 'FadeIn',
      title: '进出场动画',
      description: 'AnimatePresence + initial/animate/exit',
      component: FadeIn,
    },
    {
      id: 'Layout',
      title: 'Layout 动画',
      description: 'layout prop 自动补间尺寸变化',
      component: Layout,
    },
    {
      id: 'Gestures',
      title: '手势交互动画',
      description: 'whileHover / whileTap / drag',
      component: Gestures,
    },
    {
      id: 'Stagger',
      title: '交错编排',
      description: 'variants + staggerChildren',
      component: Stagger,
    },
    {
      id: 'SharedLayout',
      title: '共享布局过渡',
      description: 'layoutId 跨组件平滑过渡',
      component: SharedLayout,
    },
  ],
};

export default module;
