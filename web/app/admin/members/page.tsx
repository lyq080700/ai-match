'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Member } from '@/types/api';

const mockMembers: Member[] = [
  {
    id: '1',
    name: '林诗雨',
    gender: 'female',
    age: 28,
    education: '硕士',
    income: '20-30万',
    height: 165,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    hobbies: ['阅读', '旅行', '瑜伽'],
    isDeleted: false,
    createdAt: '2025-01-15',
  },
  {
    id: '2',
    name: '张明轩',
    gender: 'male',
    age: 32,
    education: '博士',
    income: '40-50万',
    height: 180,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    hobbies: ['摄影', '高尔夫', '艺术'],
    isDeleted: false,
    createdAt: '2025-01-14',
  },
  {
    id: '3',
    name: '陈思远',
    gender: 'male',
    age: 28,
    education: '本科',
    income: '25-35万',
    height: 175,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80',
    hobbies: ['音乐', '读书', '健身'],
    isDeleted: false,
    createdAt: '2025-01-13',
  },
  {
    id: '4',
    name: '王博文',
    gender: 'male',
    age: 29,
    education: '硕士',
    income: '28-38万',
    height: 172,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    hobbies: ['烹饪', '电影', '游戏'],
    isDeleted: false,
    createdAt: '2025-01-12',
  },
  {
    id: '5',
    name: '李雨晴',
    gender: 'female',
    age: 26,
    education: '本科',
    income: '15-20万',
    height: 160,
    avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=100&q=80',
    hobbies: ['绘画', '烘焙', '跑步'],
    isDeleted: false,
    createdAt: '2025-01-11',
  },
];

export default function MembersPage() {
  const [members] = useState<Member[]>(mockMembers);
  const [searchKeyword, setSearchKeyword] = useState('');

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">会员管理</h1>
        <Link href="/admin/members/new">
          <Button className="bg-slate-800 hover:bg-slate-700">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            新增会员
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="p-4 border-b border-slate-200">
          <div className="flex gap-4">
            <Input
              placeholder="搜索会员姓名..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="max-w-xs"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">头像</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">姓名</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">性别</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">年龄</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">学历</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">年收入</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">身高</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">兴趣爱好</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200">
                      {member.avatar && (
                        <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-800 font-medium">{member.name}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">
                    {member.gender === 'male' ? '男' : '女'}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600">{member.age}岁</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{member.education}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{member.income}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{member.height}cm</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {member.hobbies?.slice(0, 3).map((hobby, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-full"
                        >
                          {hobby}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-2">
                      <Link href={`/admin/members/${member.id}`}>
                        <Button variant="outline" size="sm">
                          查看
                        </Button>
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-4 py-3 border-t border-slate-200 flex items-center justify-between">
          <div className="text-sm text-slate-500">
            共 {filteredMembers.length} 条记录
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled>
              上一页
            </Button>
            <Button variant="outline" size="sm" disabled>
              下一页
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
