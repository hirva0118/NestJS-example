import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';


//referencing data modelling with user model
@Schema()
export class Profile {
  @Prop()
  hobby: string;

  @Prop()
  qualification: string;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile)