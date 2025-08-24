import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Types } from "mongoose";

@Schema()
export class Group{
    @Prop()
    groupName:string;

    @Prop({type:[{type:Types.ObjectId,ref:"User"}]})
    users:Types.ObjectId[]

}

export const GroupSchema = SchemaFactory.createForClass(Group)