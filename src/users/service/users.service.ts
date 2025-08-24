import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../schema/user.schema';
import { isValidObjectId, Model, Types } from 'mongoose';
import { CreateUserDto, UpdateUserDto } from '../dto/user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const existingUser = await this.userModel
      .findOne({ Email: createUserDto.Email })
      .exec();
    if (existingUser) {
      throw new ConflictException(
        `User will email ${createUserDto.Email} already exists`,
      );
    }

    try {
      const createdUser = new this.userModel(createUserDto);
      return await createdUser.save();
    } catch (error) {
      throw new InternalServerErrorException(
        `Error creating user ${error.message}`,
      );
    }
  }
  async findAll(): Promise<User[]> {
    return this.userModel.find().populate('profile').populate('groups').exec();
  }
  async findOne(id: string): Promise<User> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Invalid Id ${id}`);
    }

    const user = await this.userModel
      .findById(id, {
        Firstname: 1,
        Middlename: 1,
        Lastname: 1,
        Email: 1,
        Age: 1,
        address:1,
        product:1,
        groups:1,
      }).populate('profile')
      .exec();

    if (!user) {
      throw new NotFoundException(`user with id ${id} not found`);
    }
    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException(`Inavlid id ${id}`);
    }
    const existingUser = await this.userModel
      .findOne({ Email: updateUserDto.Email })
      .exec();

    if (
      existingUser &&
      (existingUser._id as Types.ObjectId).toString() !== id
    ) {
      throw new ConflictException(
        `User with email ${updateUserDto.Email} already exists`,
      );
    }

    const updatedUser = await this.userModel.findByIdAndUpdate(
      id,
      updateUserDto,
      { new: true },
    )
    .exec();

    if(!updatedUser){
        throw new NotFoundException('User updation failed')
    }
    return updatedUser;
  }

  async delete(id:string): Promise<void>{
    if(!isValidObjectId(id)){
        throw new BadRequestException(`Invalid id ${id}`);
    }
    const result = await this.userModel.findByIdAndDelete(id).exec();
    if(!result){
        throw new NotFoundException(`User not found with id ${id}`)
    }
  }
}
