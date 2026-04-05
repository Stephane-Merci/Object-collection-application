import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ObjectsService } from './objects.service';
import { ObjectsController } from './objects.controller';
import { BusinessObject, ObjectSchema } from './schemas/object.schema';
import { S3Service } from '../s3/s3.service';
import { ObjectsGateway } from '../socket/objects.gateway';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: BusinessObject.name, schema: ObjectSchema }]),
  ],
  controllers: [ObjectsController],
  providers: [ObjectsService, S3Service, ObjectsGateway],
})
export class ObjectsModule {}
