import React from 'react';
import { Image, ImageProps } from 'react-vant';

import { publicPath } from 'constants/index';
import { computedPx } from 'utils';

interface IProps extends ImageProps {
  className?: string;
  src: string;
  placeholder?: boolean; // 是否显示占位图
  onClick?: (event: React.MouseEvent<HTMLImageElement, MouseEvent>) => void;
  radius?: number; // 直接使用设计稿的大小，不需要转换
}

export default React.memo((props: IProps) => {
  const { src, onClick, className, placeholder = true, radius, ...args } = props;

  if (!src && !placeholder) return null;

  const isUrl = (url: string) => {
    if (!url) return false;
    let result = false;
    const reg = /(http:\/\/|https:\/\/)((\w|=|\?|\.|\/|&|-)+)/g;

    if (reg.test(url) || (url.indexOf('data:') != -1 && url.indexOf('base64') != -1)) {
      result = true;
    }
    return result;
  };

  return (
    <Image
      onClick={onClick}
      className={className}
      radius={radius ? computedPx(radius) : undefined}
      src={`${isUrl(src) ? src : `${publicPath}${src}`}`}
      {...args}
    />
  );
});
