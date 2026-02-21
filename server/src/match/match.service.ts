import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Match, MatchDocument } from '../schemas/match.schema';
import { Member, MemberDocument } from '../schemas/member.schema';
import { CacheService } from '../common/cache/cache.service';

interface MemberInfo {
  id: string;
  age: number;
  education: string;
  income: string;
  hobbies: string[];
  partnerRequirements?: {
    ageRange?: [number, number];
    education?: string[];
    income?: string;
    hobbies?: string[];
  };
}

@Injectable()
export class MatchService {
  constructor(
    @InjectModel(Match.name) private matchModel: Model<MatchDocument>,
    @InjectModel(Member.name) private memberModel: Model<MemberDocument>,
    private cacheService: CacheService,
  ) {}

  private calculateAgeScore(age1: number, age2: number, range?: [number, number]): number {
    if (range) {
      if (age2 >= range[0] && age2 <= range[1]) return 100;
      const diff = Math.min(Math.abs(age2 - range[0]), Math.abs(age2 - range[1]));
      return Math.max(0, 100 - diff * 10);
    }
    const diff = Math.abs(age1 - age2);
    return Math.max(0, 100 - diff * 10);
  }

  private calculateEducationScore(edu1: string, edu2?: string[]): number {
    if (!edu2 || edu2.length === 0) return 70;
    const eduLevels = ['初中', '高中', '大专', '本科', '硕士', '博士'];
    const idx1 = eduLevels.indexOf(edu1);
    if (idx1 === -1) return 50;
    for (const edu of edu2) {
      const idx2 = eduLevels.indexOf(edu);
      if (idx2 !== -1 && Math.abs(idx1 - idx2) <= 1) return 100;
    }
    return 50;
  }

  private calculateIncomeScore(income1: string, income2?: string): number {
    if (!income2) return 70;
    const incomeMap: Record<string, number> = {
      '10万以下': 1, '10-20万': 2, '20-30万': 3,
      '30-40万': 4, '40-50万': 5, '50万以上': 6
    };
    const v1 = incomeMap[income1] || 3;
    const v2 = incomeMap[income2] || 3;
    const diff = Math.abs(v1 - v2);
    return Math.max(0, 100 - diff * 20);
  }

  private calculateHobbyScore(hobbies1: string[], hobbies2?: string[]): number {
    if (!hobbies2 || hobbies2.length === 0) return 50;
    const set1 = new Set(hobbies1);
    const set2 = new Set(hobbies2);
    const intersection = [...set1].filter(x => set2.has(x));
    const union = new Set([...set1, ...set2]);
    return union.size === 0 ? 50 : (intersection.length / union.size) * 100;
  }

  calculateMatchScore(member1: MemberInfo, member2: MemberInfo): number {
    const ageScore = this.calculateAgeScore(
      member1.age, 
      member2.age, 
      member1.partnerRequirements?.ageRange
    );
    const eduScore = this.calculateEducationScore(
      member1.education, 
      member2.partnerRequirements?.education
    );
    const incomeScore = this.calculateIncomeScore(
      member1.income, 
      member2.partnerRequirements?.income
    );
    const hobbyScore = this.calculateHobbyScore(
      member1.hobbies, 
      member2.partnerRequirements?.hobbies
    );

    return Math.round(ageScore * 0.3 + eduScore * 0.2 + incomeScore * 0.25 + hobbyScore * 0.25);
  }

  private hungarianAlgorithm(costMatrix: number[][]): number[][] {
    const n = costMatrix.length;
    if (n === 0) return [];
    
    const m = costMatrix[0].length;
    const u = new Array(n + 1).fill(0);
    const v = new Array(m + 1).fill(0);
    const p = new Array(m + 1).fill(0);
    const way = new Array(m + 1).fill(0);

    for (let i = 1; i <= n; i++) {
      p[0] = i;
      let j0 = 0;
      const minv = new Array(m + 1).fill(Infinity);
      const used = new Array(m + 1).fill(false);
      
      do {
        used[j0] = true;
        const i0 = p[j0];
        let delta = Infinity;
        let j1 = 0;
        
        for (let j = 1; j <= m; j++) {
          if (!used[j]) {
            const cur = costMatrix[i0 - 1][j - 1] - u[i0] - v[j];
            if (cur < minv[j]) {
              minv[j] = cur;
              way[j] = j0;
            }
            if (minv[j] < delta) {
              delta = minv[j];
              j1 = j;
            }
          }
        }
        
        for (let j = 0; j <= m; j++) {
          if (used[j]) {
            u[p[j]] += delta;
            v[j] -= delta;
          } else {
            minv[j] -= delta;
          }
        }
        j0 = j1;
      } while (p[j0] !== 0);
      
      do {
        const j1 = way[j0];
        p[j0] = p[j1];
        j0 = j1;
      } while (j0);
    }

    const assignment: number[][] = [];
    for (let j = 1; j <= m; j++) {
      if (p[j] !== 0) {
        assignment.push([p[j] - 1, j - 1]);
      }
    }
    return assignment;
  }

  async calculateMatches(memberIds?: string[], limit?: number): Promise<{
    pairs: Array<{ memberId: string; targetMemberId: string; score: number }>;
    calculatedAt: string;
  }> {
    const cacheKey = `match:result:${memberIds?.join(',') || 'all'}:${limit || 'all'}`;
    
    const cached = await this.cacheService.get<{
      pairs: Array<{ memberId: string; targetMemberId: string; score: number }>;
      calculatedAt: string;
    }>(cacheKey);
    
    if (cached) {
      return cached;
    }

    let members: MemberInfo[];
    
    if (memberIds && memberIds.length > 0) {
      const docs = await this.memberModel.find({ _id: { $in: memberIds }, isDeleted: false });
      members = docs.map(d => ({
        id: d._id.toString(),
        age: d.age,
        education: d.education,
        income: d.income,
        hobbies: d.hobbies || [],
        partnerRequirements: d.partnerRequirements as any,
      }));
    } else {
      const docs = await this.memberModel.find({ isDeleted: false });
      members = docs.map(d => ({
        id: d._id.toString(),
        age: d.age,
        education: d.education,
        income: d.income,
        hobbies: d.hobbies || [],
        partnerRequirements: d.partnerRequirements as any,
      }));
    }

    if (limit && members.length > limit) {
      members = members.slice(0, limit);
    }

    const maleMembers = members.filter((_, i) => i % 2 === 0);
    const femaleMembers = members.filter((_, i) => i % 2 !== 0);

    const n = Math.min(maleMembers.length, femaleMembers.length);
    if (n === 0) {
      const result = { pairs: [], calculatedAt: new Date().toISOString() };
      await this.cacheService.set(cacheKey, result);
      return result;
    }

    const costMatrix: number[][] = [];
    for (let i = 0; i < n; i++) {
      const row: number[] = [];
      for (let j = 0; j < n; j++) {
        const score = this.calculateMatchScore(maleMembers[i], femaleMembers[j]);
        row.push(100 - score);
      }
      costMatrix.push(row);
    }

    const assignment = this.hungarianAlgorithm(costMatrix);
    const pairs: Array<{ memberId: string; targetMemberId: string; score: number }> = [];

    for (const [i, j] of assignment) {
      const member = maleMembers[i];
      const targetMember = femaleMembers[j];
      const score = this.calculateMatchScore(member, targetMember);
      
      pairs.push({
        memberId: member.id,
        targetMemberId: targetMember.id,
        score,
      });

      await this.matchModel.create({
        memberId: new Types.ObjectId(member.id),
        targetMemberId: new Types.ObjectId(targetMember.id),
        score,
        status: 'matched',
        calculatedAt: new Date(),
      });
    }

    const result = { pairs, calculatedAt: new Date().toISOString() };
    await this.cacheService.set(cacheKey, result);
    
    return result;
  }

  async invalidateCache(memberId?: string): Promise<void> {
    if (memberId) {
      await this.cacheService.del(`match:*${memberId}*`);
    } else {
      await this.cacheService.del('match:*');
    }
  }

  async findHistory(query: { page?: number; pageSize?: number }) {
    const { page = 1, pageSize = 10 } = query;
    const total = await this.matchModel.countDocuments();
    const list = await this.matchModel.find()
      .populate('memberId')
      .populate('targetMemberId')
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { list, total, page, pageSize };
  }
}
