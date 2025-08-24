import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CatDocument = HydratedDocument<Cat>;

@Schema({ timestamps: true })
export class Cat {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, min: 0, max: 20 })
  age: number;

  @Prop({ required: true })
  breed: string;
}

export const catSchema = SchemaFactory.createForClass(Cat);
