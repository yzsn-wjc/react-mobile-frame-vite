/**
 * 计算px转换
 */
export const computedPx = (value: string | number, designW: number = 750) => {
  const docEl = document.documentElement || document.getElementsByTagName('html')[0];
  let docWidth = docEl.clientWidth || window.innerWidth;

  docWidth = Math.min(docWidth);

  return (Number(value) / designW) * docWidth;
};
