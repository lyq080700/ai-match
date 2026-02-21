import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type MemberDocument = Member & Document;

@Schema({ timestamps: true })
export class Member {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, enum: ['male', 'female'] })
  gender: 'male' | 'female';

  @Prop({ required: true })
  age: number;

  @Prop({ required: true })
  education: string;

  @Prop({ required: true })
  income: string;

  @Prop({ required: true })
  height: number;

  @Prop()
  avatar: string;

  @Prop({ type: [String], default: [] })
  photos: string[];

  @Prop({ type: [String], default: [] })
  hobbies: string[];

  @Prop()
  bio: string;

  @Prop({ type: Object })
  partnerRequirements: {
    ageRange?: [number, number];
    education?: string[];
    income?: string;
    heightRange?: [number, number];
    hobbies?: string[];
  };

  @Prop({ default: false })
  isDeleted: boolean;
}

export const MemberSchema = SchemaFactory.createForClass(Member);
