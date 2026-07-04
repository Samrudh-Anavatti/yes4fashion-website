import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from '@/pages/Home';
import OurCollection from '@/pages/OurCollection';

const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/collection', Component: OurCollection },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
