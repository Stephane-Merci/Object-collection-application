import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ObjectDocument = BusinessObject & Document;

@Schema({ timestamps: true })
export class BusinessObject {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  imageUrl: string;

  @Prop()
  s3Key: string; // Storing the S3 key for deletion
}

export const ObjectSchema = SchemaFactory.createForClass(BusinessObject);
