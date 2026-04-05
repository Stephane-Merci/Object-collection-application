import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BusinessObject, ObjectDocument } from './schemas/object.schema';
import { S3Service } from '../s3/s3.service';
import { ObjectsGateway } from '../socket/objects.gateway';

@Injectable()
export class ObjectsService {
  constructor(
    @InjectModel(BusinessObject.name) private objectModel: Model<ObjectDocument>,
    private s3Service: S3Service,
    private objectsGateway: ObjectsGateway,
  ) {}

  async create(title: string, description: string, file: Express.Multer.File): Promise<BusinessObject> {
    const { url, key } = await this.s3Service.uploadFile(file);

    const newObject = new this.objectModel({
      title,
      description,
      imageUrl: url,
      s3Key: key,
    });

    const saved = await newObject.save();
    
    // Broadcast real-time update
    this.objectsGateway.broadcastNewObject(saved);

    return saved;
  }

  async findAll(): Promise<BusinessObject[]> {
    return this.objectModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<BusinessObject> {
    const obj = await this.objectModel.findById(id).exec();
    if (!obj) throw new NotFoundException('Object not found');
    return obj;
  }

  async remove(id: string): Promise<void> {
    const obj = await this.objectModel.findById(id).exec();
    if (!obj) throw new NotFoundException('Object not found');

    // Delete from S3
    if (obj.s3Key) {
      await this.s3Service.deleteFile(obj.s3Key);
    }

    // Delete from MongoDB
    await this.objectModel.findByIdAndDelete(id).exec();

    // Broadcast deletion
    this.objectsGateway.broadcastDeletedObject(id);
  }
}
