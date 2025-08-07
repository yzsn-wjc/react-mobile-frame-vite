import React, { Suspense } from 'react';
import { unstable_HistoryRouter as HistoryRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ConfigProvider } from 'react-vant';

import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';

import PageErrors from 'components/PageError';
import PageLoading from 'components/PageLoading';

import { history } from 'utils/history';

import routers from './router';

dayjs.locale('zh-cn');

const AppRouters = React.memo(() => {
  return (
    <HistoryRouter
      history={history as any}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Suspense fallback={<PageLoading />}>
        <Routes>
          {routers.map((item, index) => (
            <Route
              key={index}
              path={item.path}
              element={item.element}
              errorElement={item.errorElement || <PageErrors />}
            />
          ))}
          <Route path="/*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Suspense>
    </HistoryRouter>
  );
});

export default React.memo(() => {
  return (
    <div className="min-h-screen relative">
      <ConfigProvider>
        <AppRouters />
      </ConfigProvider>
    </div>
  );
});
