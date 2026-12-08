import { DemoModule } from '@shared';
import UseChain from './src/UseChain';
import UseSpring from './src/UseSpring';
import UseSprings from './src/UseSprings';
import UseTrail from './src/UseTrail';
import UseTransition from './src/UseTransition';

const module: DemoModule = {
  library: 'React Spring',
  slug: 'react-spring',
  category: 'react',
  description: '基于弹簧物理模型的 React 动画库，与渲染循环深度整合',
  docsUrl: 'https://www.react-spring.dev/docs',
  githubUrl: 'https://github.com/pmndrs/react-spring',
  demos: [
    {
      id: 'UseSpring',
      title: 'useSpring 单元素动画',
      description: 'from/to + loop 循环位移与旋转',
      component: UseSpring,
    },
    {
      id: 'UseSprings',
      title: 'useSprings 批量动画',
      description: '数组弹簧，按 index 单独触发',
      component: UseSprings,
    },
    {
      id: 'UseTrail',
      title: 'useTrail 拖尾动画',
      description: '元素首尾串联形成波浪拖尾',
      component: UseTrail,
    },
    {
      id: 'UseTransition',
      title: 'useTransition 列表过渡',
      description: '增删列表元素时自动进出场',
      component: UseTransition,
    },
    {
      id: 'UseChain',
      title: 'useChain 动画编排',
      description: '多个 spring 串联为时间轴',
      component: UseChain,
    },
  ],
};

export default module;
