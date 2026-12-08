import { DemoModule } from '@shared';
import BasicPlayer from './src/BasicPlayer';
import Controls from './src/Controls';
import DynamicLoad from './src/DynamicLoad';

const module: DemoModule = {
  library: 'Lottie',
  slug: 'lottie',
  category: 'vector',
  description:
    'After Effects 动画的 JSON 渲染引擎，设计师与开发者协作标准',
  docsUrl: 'https://airbnb.io/lottie/#/web',
  githubUrl: 'https://github.com/airbnb/lottie-web',
  demos: [
    {
      id: 'BasicPlayer',
      title: '基础播放',
      description: 'JSON 数据加载渲染 SVG 动画',
      component: BasicPlayer,
    },
    {
      id: 'Controls',
      title: '播放控制',
      description: '暂停 / 播放 / 变速 / 反向 API',
      component: Controls,
    },
    {
      id: 'DynamicLoad',
      title: '动态加载',
      description: '本地与远程 JSON 数据源切换',
      component: DynamicLoad,
    },
  ],
};

export default module;
