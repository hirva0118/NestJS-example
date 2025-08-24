import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Group } from "../schema/group.schema";
import { Model } from "mongoose";
import { GroupDto } from "../dto/user.dto";

@Injectable()
export class GroupService{
    constructor(@InjectModel(Group.name) private groupModel:Model<Group>){}

    async create(groupDto :GroupDto):Promise<Group>{
        const createGroup = new this.groupModel(groupDto);
        return createGroup.save()
    }
}