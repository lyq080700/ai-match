import { Controller, Get, Post, Body, Param, Query, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { FeedbackService } from './feedback.service';

@ApiTags('反馈管理')
@Controller('api/feedback')
export class FeedbackController {
  constructor(private readonly feedbackService: FeedbackService) {}

  @Post()
  @ApiOperation({ summary: '提交反馈' })
  @ApiBearerAuth()
  create(@Body() body: {
    matchId: string;
    result: 'very_satisfied' | 'satisfied' | 'neutral' | 'dissatisfied' | 'very_dissatisfied';
    score?: number;
    remark?: string;
  }) {
    return this.feedbackService.create(body);
  }

  @Get()
  @ApiOperation({ summary: '获取反馈列表' })
  @ApiQuery({ name: 'page', required: false, description: '页码' })
  @ApiQuery({ name: 'pageSize', required: false, description: '每页数量' })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(10), ParseIntPipe) pageSize: number,
  ) {
    return this.feedbackService.findAll({ page, pageSize });
  }

  @Get('match/:matchId')
  @ApiOperation({ summary: '根据匹配ID获取反馈' })
  @ApiParam({ name: 'matchId', description: '匹配ID' })
  findByMatchId(@Param('matchId') matchId: string) {
    return this.feedbackService.findByMatchId(matchId);
  }
}
