import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  NotFoundException,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { catService } from './service/cats.service';
import { createCatDto } from './dto/create-cat.dto';

//route will be GET/cats/breed
// @Controller('cats')
// export class CatsController{
//     @Get('breed')
//     findAll(): string{
//         return 'This action returns all cats'
//     }
// }

//route will be /cats
@Controller('cats')
export class CatsController {
  @Get()
  findall(): string {
    return 'This action returns all cats'; //findAll is arbitrary method name
  }
  @Post()
  @HttpCode(201)
  create(): string {
    return 'This action adds a new cat';
  }
  @Get(':id') //for dynamic routing /cats/2
  findOne(@Param() params: any): string {
    return `This cat is of #${params.id} id`;
  }
  //OR
  // @Get(':id')
  // findOne(@Param('id') id:string):string{
  //     return `This cat is of #${id} id`
  // }
}

//sub domain routing
//This controller only responds if the request’s host matches admin.example.com
@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    //index is arbitrary (user defined)
    return 'Admin page';
  }
}

@Controller('cats')
export class newCat {
  //constructor based injection
  constructor(private catservice: catService) {}
  @Post()
  async create(@Body() createCatDto: createCatDto) {
    const cat = this.catservice.create(createCatDto);
    return {
      success: true,
      message: 'Cat added successfully',
      data: cat,
    };
  }

  //route will be : GET /cats?age=2&breed=Persian
  @Get()
  async findFilterCat(
    @Query('age') age: number,
    @Query('breed') breed: string,
  ) {
    return `This action returns all cats filtered by age: ${age} and breed: ${breed}`;
  }

  @Get()
  async findAll()
  {
    throw new NotFoundException("Not found",{
      description:"error finding",
      cause:new Error()
    })
  }
  @Get(':id')
  async findOne(
    @Param('id' ,new ParseIntPipe({errorHttpStatusCode:HttpStatus.NOT_ACCEPTABLE}))
    id:number
  ){
    return id;
  }
}
