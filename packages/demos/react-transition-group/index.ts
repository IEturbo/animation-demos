import { DemoModule } from '@shared';
import Collapse from './src/Collapse';
import Fade from './src/Fade';
import Switch from './src/Switch';
import TransitionGroupList from './src/TransitionGroupList';

const module: DemoModule = {
  library: 'React Transition Group',
  slug: 'react-transition-group',
  category: 'react',
  description: 'React 早期官方方案，通过生命周期 className 驱动 CSS 过渡',
  docsUrl: 'http://reactcommunity.org/react-transition-group/',
  githubUrl: 'https://github.com/reactjs/react-transition-group',
  demos: [
    {
      id: 'Fade',
      title: 'CSSTransition 淡入淡出',
      description: '四阶段 className + CSS transition',
      component: Fade,
    },
    {
      id: 'Collapse',
      title: '折叠面板',
      description: 'onEnter / onEntering 手动改 height',
      component: Collapse,
    },
    {
      id: 'TransitionGroupList',
      title: '列表增删过渡',
      description: 'TransitionGroup 包裹多个 CSSTransition',
      component: TransitionGroupList,
    },
    {
      id: 'Switch',
      title: '视图切换过渡',
      description: 'SwitchTransition mode="out-in"',
      component: Switch,
    },
  ],
};

export default module;
