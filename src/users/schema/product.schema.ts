import { Prop, Schema } from "@nestjs/mongoose";

//1:M relationship with user
@Schema()
export class Product {
    @Prop()
    title:string
}