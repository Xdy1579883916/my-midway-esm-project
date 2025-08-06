import {Controller, Get, Inject, Query} from '@midwayjs/core';
import * as koa from '@midwayjs/koa';
import {UserService} from '@/service/user.service';

@Controller('/api', {
  tagName: '用户'
})
export class APIController {
  @Inject()
  ctx: koa.Context;

  @Inject()
  userService: UserService;

  @Get('/get_user', {summary: '获取用户信息'})
  async getUser(@Query('uid') uid) {
    const user = await this.userService.getUser({uid});
    return {success: true, message: 'OK', data: user};
  }
}

