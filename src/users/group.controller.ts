import { Body, Controller, Post } from '@nestjs/common';
import { GroupService } from './service/group.service';
import { GroupDto } from './dto/user.dto';

@Controller('group')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  async create(@Body() groupDtp: GroupDto) {
    const group = await this.groupService.create(groupDtp);
    return {
      success: true,
      message: 'Group created successfully',
      data: group,
    };
  }
}
