import { Body, Controller, Post } from "@nestjs/common";
import { ProfileService } from "./service/profile.service";
import { ProfileDto } from "./dto/user.dto";

@Controller('profile')
export class ProfileController{
    constructor(private readonly profileService:ProfileService){}

    @Post()
    async create(@Body() profileDto: ProfileDto){
        const profile = await this.profileService.create(profileDto);
        return{
            success:true,
            message:"Profile created successfully",
            data:profile,
        }
    }
}