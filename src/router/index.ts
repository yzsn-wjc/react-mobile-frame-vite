import RouterTransferSync, { IRouterTransferSync } from 'components/RouterTransferSync';

const routers: IRouterTransferSync[] = [
  {
    path: 'home',
    element: () => import('pages/home'),
    children: [
      {
        path: 'sub-page',
        element: () => import('pages/subPage'),
      },
    ],
  },
];

export default RouterTransferSync(routers);
