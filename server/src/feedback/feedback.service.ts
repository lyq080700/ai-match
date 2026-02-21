import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Feedback, FeedbackDocument } from '../schemas/feedback.schema';
import { Match, MatchDocument } from '../schemas/match.schema';
import { MatchService } from '../match/match.service';

@Injectable()
export class FeedbackService {
  constructor(
    @InjectModel(Feedback.name) private feedbackModel: Model<FeedbackDocument>,
    @InjectModel(Match.name) private matchModel: Model<MatchDocument>,
    private matchService: MatchService,
  ) {}

  async create(data: {
    matchId: string;
    result: 'very_satisfied' | 'satisfied' | 'neutral' | 'dissatisfied' | 'very_dissatisfied';
    score?: number;
    remark?: string;
  }): Promise<Feedback> {
    const feedback = await this.feedbackModel.create({
      matchId: new Types.ObjectId(data.matchId),
      result: data.result,
      score: data.score,
      remark: data.remark,
    });

    const scoreAdjustment = this.getScoreAdjustment(data.result);
    await this.matchModel.findByIdAndUpdate(data.matchId, {
      status: data.result.includes('dissatisfied') ? 'failed' : 'matched',
    });

    return feedback;
  }

  private getScoreAdjustment(result: string): number {
    switch (result) {
      case 'very_satisfied': return 10;
      case 'satisfied': return 5;
      case 'neutral': return 0;
      case 'dissatisfied': return -10;
      case 'very_dissatisfied': return -15;
      default: return 0;
    }
  }

  async findAll(query: { page?: number; pageSize?: number }) {
    const { page = 1, pageSize = 10 } = query;
    const total = await this.feedbackModel.countDocuments();
    const list = await this.feedbackModel.find()
      .populate('matchId')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { list, total, page, pageSize };
  }

  async findByMatchId(matchId: string): Promise<Feedback> {
    const feedback = await this.feedbackModel.findOne({ matchId: new Types.ObjectId(matchId) });
    if (!feedback) {
      throw new NotFoundException(`Feedback for match ${matchId} not found`);
    }
    return feedback;
  }
}
