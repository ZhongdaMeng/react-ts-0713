import { createBrowserRouter } from 'react-router-dom';
import { Home } from '@/views/home'
import { Board } from '@/views/board';
const routes = [
    {
        path: '/',
        element: <Home />
    },
    {
        path: "/board",
        element: <Board />
    }
];
// createBrowserRouter
// createHashRouter
// createMemoryRouter
// createStaticRouter
export const router = createBrowserRouter(routes);
