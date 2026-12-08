import { createHashRouter, Navigate } from 'react-router-dom';
import App from '../App';
import Category from '../pages/Category';
import DemoView from '../pages/DemoView';
import Home from '../pages/Home';
import Library from '../pages/Library';

export const router = createHashRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: 'category/:category', element: <Category /> },
      { path: 'library/:library', element: <Library /> },
      { path: 'library/:library/:demoId', element: <DemoView /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
]);
