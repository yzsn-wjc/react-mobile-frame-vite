import React, { Suspense } from 'react';
import type { RouteObject } from 'react-router-dom';

import PageLoading from 'components/PageLoading';

import loopRoutes from 'utils/router';

export interface IRouterTransferSync extends Omit<RouteObject, 'element' | 'children'> {
  name?: string;
  element: any;
  children?: IRouterTransferSync[];
}

const RouterTransferSync = (routers: IRouterTransferSync[]): RouteObject[] => {
  const newRouters = loopRoutes(routers);
  return newRouters.map((item) => {
    const { element } = item;

    let LazyCom = element;
    if (typeof element === 'function') {
      LazyCom = React.lazy(element);
    }

    return {
      ...item,
      element: (
        <Suspense fallback={<PageLoading />}>
          <LazyCom />
        </Suspense>
      ),
    };
  });
};

export default RouterTransferSync;
