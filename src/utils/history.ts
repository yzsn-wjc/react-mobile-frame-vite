import type { History } from "history";

import { routeBaseName } from "constants/index";
import { createBrowserHistory } from "history";

export const history: History = createBrowserHistory() as History;

const geturl = (url: string) => {
  if (!url.startsWith(routeBaseName)) {
    return `${routeBaseName}${url}`;
  }

  return url;
};

/**
 * 导航到指定路径
 *
 * @param path 要导航到的路径
 */
export const navgateTo = (path: string) => {
  const url = geturl(path);
  history.push(url);
};

/**
 * 重定向到指定路径
 *
 * @param path 要重定向到的路径
 */
export const reditctTo = (path: string) => {
  const url = geturl(path);
  history.replace(url);
};

/**
 * 返回上一页
 *
 * 使用浏览器历史记录返回上一页。
 */
export const goBack = () => {
  history.back();
};
