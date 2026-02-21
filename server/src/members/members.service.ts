import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Member, MemberDocument } from '../schemas/member.schema';
import { CreateMemberDto, UpdateMemberDto } from './dto/member.dto';

@Injectable()
export class MembersService {
  constructor(
    @InjectModel(Member.name) private memberModel: Model<MemberDocument>,
  ) {}

  async create(createMemberDto: CreateMemberDto): Promise<Member> {
    const createdMember = new this.memberModel(createMemberDto);
    return createdMember.save();
  }

  async findAll(query: {
    page?: number;
    pageSize?: number;
    keyword?: string;
    gender?: string;
    minAge?: number;
    maxAge?: number;
  }): Promise<{ list: Member[]; total: number; page: number; pageSize: number }> {
    const { page = 1, pageSize = 10, keyword, gender, minAge, maxAge } = query;
    
    const filter: any = { isDeleted: false };
    
    if (keyword) {
      filter.name = { $regex: keyword, $options: 'i' };
    }
    if (gender) {
      filter.gender = gender;
    }
    if (minAge || maxAge) {
      filter.age = {};
      if (minAge) filter.age.$gte = minAge;
      if (maxAge) filter.age.$lte = maxAge;
    }

    const total = await this.memberModel.countDocuments(filter);
    const list = await this.memberModel
      .find(filter)
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { list, total, page, pageSize };
  }

  async findOne(id: string): Promise<Member> {
    const member = await this.memberModel.findOne({ _id: id, isDeleted: false });
    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return member;
  }

  async update(id: string, updateMemberDto: UpdateMemberDto): Promise<Member> {
    const updatedMember = await this.memberModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      updateMemberDto,
      { new: true },
    );
    if (!updatedMember) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
    return updatedMember;
  }

  async remove(id: string): Promise<void> {
    const result = await this.memberModel.findOneAndUpdate(
      { _id: id, isDeleted: false },
      { isDeleted: true },
    );
    if (!result) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }
  }
}
