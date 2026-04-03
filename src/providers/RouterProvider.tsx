import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { Example } from '@/pages/example';
import { FormExample } from '@/pages/FormExample';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Example />,
  },
  {
    path: '/form',
    element: <FormExample />,
  },
]);

export default function AppRouterProvider() {
  return <RouterProvider router={router} />;
}
