import { Module } from "@nestjs/common";
import { CatsController } from "./cats.controller";
import { catService } from "./service/cats.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Cat, catSchema } from "./schemas/cat.schema";

@Module({
    imports:[MongooseModule.forFeature([{name:Cat.name ,schema:catSchema}])],
    controllers:[CatsController],
    providers:[catService],
})

export class CatsModule {}