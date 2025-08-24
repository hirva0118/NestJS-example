import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import  { HydratedDocument, Schema as MongooseSchema } from 'mongoose';
import { Address } from './address.schema';
import { Profile } from './profile.schema';
import { Product } from './product.schema';

export type UserDocument = HydratedDocument<User>

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  Firstname: string;

  @Prop()
  Middlename: string;

  @Prop({ required: true })
  Lastname: string;

  @Prop({ required: true })
  Email: string;

  @Prop({ required: true, min: 0, max: 120 })
  Age: number;

  //1:1 relationship with address (use of embedded)
  @Prop({type:Address})
  address:Address

  //1:1 relationship with profile (use of referencing)
  @Prop({type:MongooseSchema.Types.ObjectId , ref:'Profile'})
  profile:Profile

  //1:M relationship with product(use of embedded)
  @Prop({type:[Product]})
  product:Product[]

  //N:M relationship with group (use of referencing)
  @Prop({type:[{type:MongooseSchema.Types.ObjectId,ref:"Group"}]})
    groups:MongooseSchema.Types.ObjectId[]
}

export const UserSchema = SchemaFactory.createForClass(User)
