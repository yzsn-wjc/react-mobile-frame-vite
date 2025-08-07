### 技术

- React18
- React Router v7
- React Vant v3
- Axios
- TypeScript
- Tailwind CSS v3
- zustand
- axios
- Prettier 代码格式化 头部自动排序

### 启动

```shell
pnpm i
npm run start
```

### 路由

```js
// 路由格式化处理成打平结构-不存在嵌套结构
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

// 上面的路由会被格式化处理成如下结构
// [
//   {
//     path: 'home',
//     element: () => import('pages/home'),
//   },
//   {
//     path: 'home/sub-page',
//     element: () => import('pages/subPage'),
//   },
// ];

```

### 请求

```js
import { GET, POST } from 'request';

GET(url, data);
POST(url, data);
```

### 状态管理

```js
import { useCommonStore, getUserInfo } from 'store';

// 组件内部
const { userInfo } = useCommonStore((store) => ({
  userInfo: store.userInfo,
}));

// 组件外部
const userInfo = getUserInfo();
```

### 静态资源

```js
// 存储位置 public/static/
// 图片使用方式
import Image from 'components/Image';

<Image src="static/images/WechatIMG1.jpg" />;
```

### tailwindcss

```js
// 安装编辑器插件Tailwind CSS IntelliSense 编辑器类名智能提示
import { cn } from 'utils/cssMerge';

<div class="flex justify-center items-center"></div>
<div class={cn('flex justify-center items-center', 'text-24/40', { 'text-red-500': true })}></div>

```

### Prettier- 安装编辑器插件Prettier 代码格式化 头部自动排序
