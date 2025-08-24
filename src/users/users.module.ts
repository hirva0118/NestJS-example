import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './service/users.service';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schema/user.schema';
import { Profile, ProfileSchema } from './schema/profile.schema';
import { ProfileController } from './profile.controller';
import { ProfileService } from './service/profile.service';
import { Group, GroupSchema } from './schema/group.schema';
import { GroupController } from './group.controller';
import { GroupService } from './service/group.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Profile.name, schema: ProfileSchema },
      { name: Group.name, schema: GroupSchema },
    ]),
  ],
  controllers: [UsersController, ProfileController,GroupController],
  providers: [UsersService, ProfileService,GroupService],
})
export class UsersModule {}
