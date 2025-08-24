import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, UseInterceptors } from '@nestjs/common';
import { UsersService } from './service/users.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { AuthGuard } from './guards/auth.guards';
import { LoggingInterceptor } from './interceptors/logging.interceptor';

@Controller('users')
@UseInterceptors(LoggingInterceptor)
export class UsersController {
    constructor(private readonly usersService:UsersService){}

    @Post()
    async create(@Body() createUserDto:CreateUserDto){
        const user = await this.usersService.create(createUserDto);
        return {
            success:true,
            message:"User created succesfully",
            data: user
        };
    }
    @Get()
    @UseGuards(AuthGuard)
    async findAll(){
        const users = await this.usersService.findAll();
        return {
            success:true,
            message:"User fetched successfully",
            data:users
        }
    }
    @Get(':id')
    async findOne(@Param('id') id:string){
        const user = await this.usersService.findOne(id)
        return {
            success:true,
            message:"User fetched successfully",
            data:user
        }
    }
    @Patch(':id')
    @UseGuards(AuthGuard)
    async update(@Param('id') id:string, @Body() updateUserDto:UpdateUserDto){
        const user = await this.usersService.update(id,updateUserDto);
        return {
            success:true,
            message:"User Updated successfully",
            data:user
        }
    }

    @Delete(':id')
    @UseGuards(AuthGuard)
    async delete(@Param('id') id:string){
        const user = await this.usersService.delete(id)
        return{
            success:true,
            message:"User deleted successfully",
            data:user
        }
    }
}
