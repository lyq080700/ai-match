'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { MatchRecord, Member } from '@/types/api';

const mockMatchRecords: (MatchRecord & { member?: Member; targetMember?: Member })[] = [
  {
    id: '1',
    memberId: '1',
    targetMemberId: '2',
    score: 92,
    status: 'matched',
    createdAt: '2025-01-15',
    member: {
      id: '1',
      name: '林诗雨',
      gender: 'female',
      age: 28,
      education: '硕士',
      income: '20-30万',
      height: 165,
    },
    targetMember: {
      id: '2',
      name: '张明轩',
      gender: 'male',
      age: 32,
      education: '博士',
      income: '40-50万',
      height: 180,
    },
  },
  {
    id: '2',
    memberId: '3',
    targetMemberId: '4',
    score: 88,
    status: 'matched',
    createdAt: '2025-01-14',
    member: {
      id: '3',
      name: '陈思远',
      gender: 'male',
      age: 28,
      education: '本科',
      income: '25-35万',
      height: 175,
    },
    targetMember: {
      id: '4',
      name: '王博文',
      gender: 'male',
      age: 29,
      education: '硕士',
      income: '28-38万',
      height: 172,
    },
  },
  {
    id: '3',
    memberId: '5',
    targetMemberId: '1',
    score: 85,
    status: 'pending',
    createdAt: '2025-01-13',
    member: {
      id: '5',
      name: '李雨晴',
      gender: 'female',
      age: 26,
      education: '本科',
      income: '15-20万',
      height: 160,
    },
    targetMember: {
      id: '1',
      name: '林诗雨',
      gender: 'female',
      age: 28,
      education: '硕士',
      income: '20-30万',
      height: 165,
    },
  },
];

export default function MatchPage() {
  const [matchRecords] = useState(mockMatchRecords);
  const [isCalculating, setIsCalculating] = useState(false);

  const handleCalculate = async () => {
    setIsCalculating(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsCalculating(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600 bg-green-50';
    if (score >= 80) return 'text-blue-600 bg-blue-50';
    if (score >= 70) return 'text-yellow-600 bg-yellow-50';
    return 'text-slate-600 bg-slate-50';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'matched':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">已匹配</span>;
      case 'pending':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">待处理</span>;
      case 'failed':
        return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">未匹配</span>;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">匹配管理</h1>
        <Button 
          className="bg-slate-800 hover:bg-slate-700" 
          onClick={handleCalculate}
          disabled={isCalculating}
        >
          {isCalculating ? (
            <>
              <svg className="w-4 h-4 mr-2 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              计算中...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              重新计算匹配
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-800">{matchRecords.length}</div>
              <div className="text-sm text-slate-500">总匹配数</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {matchRecords.filter((r) => r.status === 'matched').length}
              </div>
              <div className="text-sm text-slate-500">已匹配</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600">
                {matchRecords.filter((r) => r.status === 'pending').length}
              </div>
              <div className="text-sm text-slate-500">待处理</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">匹配记录</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">会员</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">匹配对象</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">匹配分</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">状态</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">匹配时间</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {matchRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                          {record.member?.avatar && (
                            <img src={record.member.avatar} alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-800">{record.member?.name}</div>
                          <div className="text-xs text-slate-500">{record.member?.age}岁</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                          {record.targetMember?.avatar && (
                            <img src={record.targetMember.avatar} alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-800">{record.targetMember?.name}</div>
                          <div className="text-xs text-slate-500">{record.targetMember?.age}岁</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-sm font-medium ${getScoreColor(record.score)}`}>
                        {record.score}分
                      </span>
                    </td>
                    <td className="px-4 py-3">{getStatusBadge(record.status)}</td>
                    <td className="px-4 py-3 text-sm text-slate-600">{record.createdAt}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          查看
                        </Button>
                        <Button variant="outline" size="sm">
                          反馈
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
