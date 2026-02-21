'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PhotoCard } from '@/components/PhotoCard';
import { UserGrid } from '@/components/UserGrid';

const profilePhotos = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80',
  'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&q=80',
  'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=600&q=80',
  'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80',
];

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: '林诗雨',
    age: 28,
    gender: 'female',
    education: '硕士',
    income: '20-30万',
    height: 165,
    hobbies: ['阅读', '旅行', '瑜伽'],
    bio: '热爱生活的女孩，寻找志同道合的另一半',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
  });

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="overflow-hidden">
            {/* Cover Image */}
            <div 
              className="h-64 md:h-80 bg-cover bg-center relative"
              style={{
                backgroundImage: 'url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80")',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <CardContent className="relative pb-6 -mt-16">
              {/* Avatar */}
              <div className="flex flex-col items-center mb-6">
                <div className="relative">
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img 
                      src={profile.avatar} 
                      alt={profile.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </button>
                  )}
                </div>
                <h2 className="mt-4 text-2xl font-medium text-gray-800">{profile.name}</h2>
                <p className="text-gray-500">{profile.age}岁 · {profile.education} · {profile.income}</p>
                <Button 
                  variant={isEditing ? "default" : "outline"} 
                  onClick={() => setIsEditing(!isEditing)}
                  className="mt-4 bg-slate-800 hover:bg-slate-700 border-slate-800"
                >
                  {isEditing ? '保存' : '编辑资料'}
                </Button>
              </div>

              {/* Stats */}
              <div className="flex justify-center gap-12 py-4 border-t border-b border-gray-100">
                <div className="text-center">
                  <div className="text-2xl font-medium text-gray-800">156</div>
                  <div className="text-sm text-gray-500">喜欢</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-gray-800">42</div>
                  <div className="text-sm text-gray-500">匹配</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium text-gray-800">12</div>
                  <div className="text-sm text-gray-500">消息</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">关于我</CardTitle>
            </CardHeader>
            <CardContent>
              {isEditing ? (
                <textarea 
                  className="w-full p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows={4}
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                />
              ) : (
                <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Hobbies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">兴趣爱好</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.hobbies.map((hobby, index) => (
                  <motion.span 
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="px-4 py-2 bg-slate-100 text-slate-700 rounded-full text-sm"
                  >
                    {hobby}
                  </motion.span>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Partner Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-medium">择偶要求</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: '年龄范围', value: '26-35岁' },
                  { label: '学历要求', value: '本科及以上' },
                  { label: '身高要求', value: '170-185cm' },
                  { label: '收入要求', value: '20万以上' },
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">{item.label}</div>
                    <div className="font-medium text-gray-800">{item.value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Photo Gallery - Masonry Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-xl font-medium text-gray-800 mb-4">我的相册</h2>
          <UserGrid layout="masonry">
            {profilePhotos.map((photo, index) => (
              <PhotoCard
                key={index}
                src={photo}
                alt={`照片 ${index + 1}`}
                aspectRatio="portrait"
              />
            ))}
          </UserGrid>
        </motion.div>
      </main>
    </div>
  );
}
