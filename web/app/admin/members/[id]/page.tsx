'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Member } from '@/types/api';

const mockMember: Member = {
  id: '1',
  name: '林诗雨',
  gender: 'female',
  age: 28,
  education: '硕士',
  income: '20-30万',
  height: 165,
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  hobbies: ['阅读', '旅行', '瑜伽'],
  bio: '热爱生活的女孩，寻找志同道合的另一半',
  partnerRequirements: {
    ageRange: [26, 35],
    education: ['本科', '硕士'],
    income: '20万以上',
    heightRange: [170, 185],
  },
  createdAt: '2025-01-15',
};

const educationOptions = ['初中', '高中', '大专', '本科', '硕士', '博士'];
const incomeOptions = ['10万以下', '10-20万', '20-30万', '30-40万', '40-50万', '50万以上'];
const hobbyOptions = ['阅读', '旅行', '瑜伽', '健身', '音乐', '电影', '烹饪', '摄影', '高尔夫', '游泳', '跑步', '登山'];

export default function MemberDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Member>(mockMember);

  const handleSave = async () => {
    console.log('Saving:', formData);
    setIsEditing(false);
  };

  const toggleHobby = (hobby: string) => {
    setFormData((prev) => ({
      ...prev,
      hobbies: prev.hobbies?.includes(hobby)
        ? prev.hobbies.filter((h) => h !== hobby)
        : [...(prev.hobbies || []), hobby],
    }));
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={() => router.back()}>
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </Button>
        <h1 className="text-2xl font-semibold text-slate-800">会员详情</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-200 mb-4">
                  {formData.avatar && (
                    <img src={formData.avatar} alt={formData.name} className="w-full h-full object-cover" />
                  )}
                </div>
                <h2 className="text-xl font-semibold text-slate-800">{formData.name}</h2>
                <p className="text-slate-500">{formData.age}岁 · {formData.gender === 'male' ? '男' : '女'}</p>
                <p className="text-sm text-slate-500 mt-1">{formData.education} · {formData.income}</p>
                
                <div className="mt-6 w-full">
                  <Button 
                    className="w-full bg-slate-800 hover:bg-slate-700" 
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? '取消编辑' : '编辑资料'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">基本信息</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {isEditing ? (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">姓名</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">年龄</label>
                      <Input
                        type="number"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">学历</label>
                      <select
                        value={formData.education}
                        onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      >
                        {educationOptions.map((edu) => (
                          <option key={edu} value={edu}>{edu}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">年收入</label>
                      <select
                        value={formData.income}
                        onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                      >
                        {incomeOptions.map((inc) => (
                          <option key={inc} value={inc}>{inc}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">身高 (cm)</label>
                    <Input
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: parseInt(e.target.value) })}
                    />
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">姓名</span>
                    <p className="text-slate-800 font-medium">{formData.name}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">年龄</span>
                    <p className="text-slate-800 font-medium">{formData.age}岁</p>
                  </div>
                  <div>
                    <span className="text-slate-500">学历</span>
                    <p className="text-slate-800 font-medium">{formData.education}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">年收入</span>
                    <p className="text-slate-800 font-medium">{formData.income}</p>
                  </div>
                  <div>
                    <span className="text-slate-500">身高</span>
                    <p className="text-slate-800 font-medium">{formData.height}cm</p>
                  </div>
                  <div>
                    <span className="text-slate-500">注册时间</span>
                    <p className="text-slate-800 font-medium">{formData.createdAt}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">兴趣爱好</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <div className="flex flex-wrap gap-2">
                  {hobbyOptions.map((hobby) => (
                    <button
                      key={hobby}
                      type="button"
                      onClick={() => toggleHobby(hobby)}
                      className={`px-3 py-1.5 rounded-full text-sm cursor-pointer ${
                        formData.hobbies?.includes(hobby)
                          ? 'bg-slate-800 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {hobby}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {formData.hobbies?.map((hobby, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm">
                      {hobby}
                    </span>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {isEditing && (
            <div className="flex justify-end gap-4">
              <Button variant="outline" onClick={() => setIsEditing(false)}>取消</Button>
              <Button className="bg-slate-800 hover:bg-slate-700" onClick={handleSave}>保存</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
