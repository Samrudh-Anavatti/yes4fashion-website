import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from '@/pages/Home';
import WomensWear from '@/pages/WomensWear';
import MensWear from '@/pages/MensWear';
import KidsWear from '@/pages/KidsWear';

const router = createBrowserRouter([
  { path: '/', Component: Home },
  { path: '/womens-wear', Component: WomensWear },
  { path: '/mens-wear', Component: MensWear },
  { path: '/kids-wear', Component: KidsWear },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
