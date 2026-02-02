import { Controller, Get, Param } from '@nestjs/common';

@Controller('user')
export class UserController {
  @Get('all')
  findAll() {
    return 'This action returns all users';
  }
  @Get(':id/:name')
  findOne(@Param('id') id: string, @Param('name') name: string) {
    return { id, name };
  }
}
