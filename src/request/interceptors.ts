import { Toast } from 'react-vant';

import { AxiosResponse, InternalAxiosRequestConfig } from 'axios';

import { getStoragedData } from 'utils/storage';

interface IResponseConfig extends InternalAxiosRequestConfig {
  needErrorToast?: boolean;
}

// 请求拦截器
export const useRequestInterceptors = (config: InternalAxiosRequestConfig) => {
  const token = getStoragedData('token');
  if (token) {
    config.headers['tokenkey'] = token;
  }
  return config;
};

// 处理请求错误
export const useRequestErrorInterceptors = (error: any) => {
  return Promise.reject(error);
};

// 响应拦截器
export const useResponseInterceptors = (response: AxiosResponse) => {
  const { data } = response;
  const { needErrorToast = true } = response.config as IResponseConfig;
  if (data.code !== 200 && needErrorToast) {
    Toast({ message: data.message });
    return Promise.reject(data);
  }
  return data;
};

// 处理响应错误
export const useResponseErrorInterceptors = (error: any) => {
  const { needErrorToast = true } = error.config;
  if (needErrorToast) {
    Toast({ message: error.message });
  }
  return Promise.reject(error);
};
