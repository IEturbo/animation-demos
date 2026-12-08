import { createHashRouter, Navigate } from 'react-router-dom';
import App from '../App';
import Home from '../pages/Home';
import Category from '../pages/Category';
import Library from '../pages/Library';
import DemoView from '../pages/DemoView';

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
