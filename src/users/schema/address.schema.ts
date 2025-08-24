import { Prop, Schema } from "@nestjs/mongoose";

//embedded  data modelling with User model
@Schema()
export class Address {
    @Prop()
    street :string

    @Prop()
    city:string
}