import {
  createRootRoute,
  createRoute,
  createRouter,
  Navigate,
} from '@tanstack/react-router';
import AppLayout from '@/layouts/AppLayout';
import Home from '@/pages/Home/Home';
import BookPage from '@/pages/Book/BookPage';

const ProtectedLayout = () => {
  // const routerState = useRouterState();
  // const navigate = useNavigate();
  // const search = useSearch({ from: '__root__' }) as RootSearchParams;

  //future check and navigate to login page if user not found
  // useEffect(() => {
  //   if (
  // user not found &&
  //     routerState.location.pathname !== '/login' &&
  //     routerState.location.pathname !== '/register'
  //   ) {
  //     navigate({
  //       to: '/',
  //       search: search,
  //       replace: true,
  //     });
  //   }
  // }, [routerState.location.pathname, navigate, search]);

  return <AppLayout />;
};

const rootRoute = createRootRoute({
  component: ProtectedLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
});

const bookRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/books/$bookId',
  component: BookPage,
});

const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '*',
  component: () => <Navigate to="/" />,
});

const routeTree = rootRoute.addChildren([homeRoute, bookRoute, notFoundRoute]);

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultStaleTime: 5000,
  scrollRestoration: true,
  defaultPendingComponent: () => <div>Loading...</div>,
});
