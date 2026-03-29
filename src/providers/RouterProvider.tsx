import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Example } from '@/pages/example';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Example />,
  },
]);

export default function AppRouterProvider() {
  return <RouterProvider router={router} />;
}
