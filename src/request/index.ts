import Axios, { AxiosRequestConfig } from 'axios';

import { defultHeaders, timeout } from './config';
import {
  useRequestErrorInterceptors,
  useRequestInterceptors,
  useResponseErrorInterceptors,
  useResponseInterceptors,
} from './interceptors';

export interface IRequestConfig extends AxiosRequestConfig {
  needErrorToast?: boolean;
}

const axiosInstance = Axios.create({
  timeout,
  headers: defultHeaders,
});

axiosInstance.interceptors.request.use(useRequestInterceptors, useRequestErrorInterceptors);
axiosInstance.interceptors.response.use(useResponseInterceptors, useResponseErrorInterceptors);

export const Request = (config: IRequestConfig) => {
  return axiosInstance.request(config);
};

export const Get = async (url: string, data?: IObject, config?: IRequestConfig) => {
  return Request({ url, method: 'GET', params: data, ...config });
};

export const Post = (url: string, data?: IObject, config?: IRequestConfig) => {
  return Request({ url, method: 'POST', data, ...config });
};
