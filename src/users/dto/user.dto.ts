import { PartialType } from '@nestjs/mapped-types';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';

export class AddressDto {
  @IsString()
  @IsNotEmpty()
  street: string;

  @IsString()
  @IsNotEmpty()
  city: string;
}

export class ProfileDto {
  @IsString()
  @IsNotEmpty()
  hobby: string;

  @IsString()
  @IsNotEmpty()
  qualification: string;
}

export class ProductDto {
  @IsNotEmpty()
  @IsString()
  title: string;
};

export class GroupDto{
  @IsNotEmpty()
  @IsString()
  groupName:string

  @IsNotEmpty()
  users:string[]
}

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 15)
  Firstname: string;

  @IsString()
  @Length(2, 20)
  @IsOptional()
  Middlename: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 20)
  Lastname: string;

  @IsEmail({}, { message: 'Enter Valid email address' })
  @IsNotEmpty()
  Email: string;

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
  @Max(120)
  Age: number;

  @IsNotEmpty()
  address: AddressDto;

  @IsNotEmpty()
  profile: String;

  @IsNotEmpty()
  product: ProductDto[];

  @IsOptional()
  groups :GroupDto[];
}

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsOptional()
  @IsString()
  @Length(2, 15)
  Firstname?: string;

  @IsString()
  @Length(2, 20)
  @IsOptional()
  Middlename: string;

  @IsString()
  @Length(2, 20)
  @IsOptional()
  Lastname: string;

  @IsEmail({}, { message: 'Enter Valid email address' })
  @IsOptional()
  Email: string;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(120)
  Age: number;
}
