import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Profile } from '../schema/profile.schema';
import { Model } from 'mongoose';
import { ProfileDto } from '../dto/user.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile.name) private profileModel: Model<Profile>,
  ) {}

  async create(profileDto: ProfileDto): Promise<Profile> {
    const createProfile = new this.profileModel(profileDto);
    return createProfile.save();
  }
}
