import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type MatchDocument = Match & Document;

@Schema({ timestamps: true })
export class Match {
  @Prop({ type: Types.ObjectId, ref: 'Member', required: true })
  memberId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Member', required: true })
  targetMemberId: Types.ObjectId;

  @Prop({ required: true })
  score: number;

  @Prop({ required: true, enum: ['pending', 'matched', 'failed'], default: 'pending' })
  status: 'pending' | 'matched' | 'failed';

  @Prop()
  calculatedAt: Date;
}

export const MatchSchema = SchemaFactory.createForClass(Match);
