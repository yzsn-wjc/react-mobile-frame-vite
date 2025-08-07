/**
 * 将路由打平
 * @param routers 路由数组
 * @returns 打平后的路由数组
 */
const loopRoutes = (routers: IObject[]) => {
  const routesArr: IObject[] = [];

  const loop = (lopRouters: IObject[], parentPath: string = '') => {
    lopRouters.forEach((item) => {
      if (item.element) routesArr.push({ ...item, path: `${parentPath}/${item.path}` });
      if (item.children && item.children.length) {
        loop(item.children, `${parentPath}/${item.path}`);
      }
    });
  };

  loop(routers);

  return routesArr;
};

export default loopRoutes;
