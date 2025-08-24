import { IsInt, IsString, Length, Max, Min, } from "class-validator";

export class createCatDto{
    @IsString()
    @Length(3,15)
    name:string;

    @IsInt()
    @Min(3)
    @Max(20)
    age:number;

    @IsString()
    breed:string
}