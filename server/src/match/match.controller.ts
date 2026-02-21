import { Controller, Get, Post, Param, Body, Query, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { MatchService } from './match.service';

@ApiTags('匹配管理')
@Controller('api')
export class MatchController {
  constructor(private readonly matchService: MatchService) {}

  @Post('match/calculate')
  @ApiOperation({ summary: '计算最优匹配' })
  @ApiBearerAuth()
  calculate(@Body() body: { memberIds?: string[]; limit?: number }) {
    return this.matchService.calculateMatches(body.memberIds, body.limit);
  }

  @Get('match/history')
  @ApiOperation({ summary: '获取匹配历史' })
  @ApiQuery({ name: 'page', required: false, description: '页码' })
  @ApiQuery({ name: 'pageSize', required: false, description: '每页数量' })
  getHistory(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(10), ParseIntPipe) pageSize: number,
  ) {
    return this.matchService.findHistory({ page, pageSize });
  }

  @Post('match/:matchId/recalculate')
  @ApiOperation({ summary: '重新计算匹配' })
  @ApiParam({ name: 'matchId', description: '匹配ID' })
  recalculate(@Param('matchId') matchId: string) {
    return this.matchService.calculateMatches([matchId]);
  }
}
