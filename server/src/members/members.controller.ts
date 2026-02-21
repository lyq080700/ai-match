import { 
  Controller, 
  Get, 
  Post, 
  Put, 
  Delete, 
  Body, 
  Param, 
  Query,
  ParseIntPipe,
  DefaultValuePipe 
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { MembersService } from './members.service';
import { CreateMemberDto, UpdateMemberDto } from './dto/member.dto';

@ApiTags('会员管理')
@Controller('api/members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post()
  @ApiOperation({ summary: '创建会员' })
  @ApiResponse({ status: 201, description: '会员创建成功' })
  create(@Body() createMemberDto: CreateMemberDto) {
    return this.membersService.create(createMemberDto);
  }

  @Get()
  @ApiOperation({ summary: '获取会员列表' })
  @ApiQuery({ name: 'page', required: false, description: '页码' })
  @ApiQuery({ name: 'pageSize', required: false, description: '每页数量' })
  @ApiQuery({ name: 'keyword', required: false, description: '搜索关键词' })
  @ApiQuery({ name: 'gender', required: false, description: '性别' })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('pageSize', new DefaultValuePipe(10), ParseIntPipe) pageSize: number,
    @Query('keyword') keyword?: string,
    @Query('gender') gender?: string,
    @Query('minAge', new DefaultValuePipe(0), ParseIntPipe) minAge?: number,
    @Query('maxAge', new DefaultValuePipe(100), ParseIntPipe) maxAge?: number,
  ) {
    return this.membersService.findAll({ page, pageSize, keyword, gender, minAge, maxAge });
  }

  @Get(':id')
  @ApiOperation({ summary: '获取会员详情' })
  @ApiParam({ name: 'id', description: '会员ID' })
  findOne(@Param('id') id: string) {
    return this.membersService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: '更新会员信息' })
  @ApiParam({ name: 'id', description: '会员ID' })
  update(@Param('id') id: string, @Body() updateMemberDto: UpdateMemberDto) {
    return this.membersService.update(id, updateMemberDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除会员' })
  @ApiParam({ name: 'id', description: '会员ID' })
  remove(@Param('id') id: string) {
    return this.membersService.remove(id);
  }
}
