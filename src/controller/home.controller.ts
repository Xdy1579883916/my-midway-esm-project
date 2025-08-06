import {Controller, Get, Inject} from '@midwayjs/core';
import koa from "@midwayjs/koa";
import type { AnyApiReferenceConfiguration } from '@scalar/types'
import {ApiExcludeController} from "@midwayjs/swagger";

@Controller('/')
@ApiExcludeController()
export class HomeController {
  @Inject()
  ctx: koa.Context;

  @Get('/')
  async home(): Promise<string> {
    return 'Hello ~';
  }

  @Get('/_doc')
  async doc() {
    const swagger = this.ctx.app.getConfig('swagger')
    // 从 swagger 配置中获取文档地址
    const url = swagger.swaggerPath
    // swagger 标题
    const title = swagger.title

    // scalar/types 可以提供相关的类型提示
    const data: AnyApiReferenceConfiguration = {
      url: `${url}/index.json`,
      title: "xxx",
      theme: 'kepler',
      favicon: 'https://www.midwayjs.org/img/logo.svg',
      layout: 'modern',
      servers: [
        {
          url: 'http://localhost:7001',
          description: '开发环境',
        },
      ],
      darkMode: true,
      hideDownloadButton: true,
      hideModels: true,
      defaultHttpClient: {
        targetKey: 'node',
        clientKey: 'fetch',
      },
    }

    // 最后使用简单的字符串拼接 HTML
    return `<!doctypehtml>
      <title>${title}</title>
      <meta charset=utf-8>
      <meta content="width=device-width,initial-scale=1" name=viewport>
      <div id=app></div>
      <script src=https://cdn.jsdelivr.net/npm/@scalar/api-reference>
      </script>
      <script>Scalar.createApiReference("#app", ${JSON.stringify(data)})</script>
    `
  }
}
