import axios, { AxiosInstance, CreateAxiosDefaults } from 'axios'
import { initMockDatas } from './mock';
import { RequestOptionsType } from './type';

// 初始化拦截器
const _initInterceptors = (instance: AxiosInstance)=>{
    instance.interceptors.request.use((config)=>{
        return config;
    });

    instance.interceptors.response.use((response)=>{
        if( response.status !== 200 ){
            return Promise.reject(response);
        }

        const data = response.data;
        if( data.code === 200 ){
            return data;
        }
        return response;
    })
}

export const createRequest = (config:CreateAxiosDefaults, options?:RequestOptionsType) => {
    
    initMockDatas(!!options?.mock?.enabled, options?.mock?.data||[]);

    const instance = axios.create(config);

    _initInterceptors(instance);

    return instance;
}