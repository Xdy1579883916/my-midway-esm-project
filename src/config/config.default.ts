import { MidwayConfig } from '@midwayjs/core';
import { renderJSON } from '@midwayjs/swagger';

export default {
  // use for cookie sign key, should change to your own and keep security
  keys: '1754359310112_3732',
  koa: {
    port: 7001,
  },
  swagger: {
    swaggerUIRender: renderJSON,
    title: 'API 接口文档',
    description: 'xxx 平台',
    version: '1.0.0',
  },
} as MidwayConfig;
