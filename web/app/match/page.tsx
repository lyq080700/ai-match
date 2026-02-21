'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { PhotoCard } from '@/components/PhotoCard';
import { UserGrid } from '@/components/UserGrid';
import { Match, User } from '@/types/api';

const mockMatches: (Match & { targetUser?: User })[] = [
  {
    id: '1',
    userId: '1',
    targetUserId: '101',
    score: 92,
    status: 'pending',
    createdAt: '2025-01-15',
    targetUser: {
      id: '101',
      name: '林逸晨',
      age: 30,
      education: '硕士',
      income: '30-40万',
      height: 178,
      hobbies: ['摄影', '咖啡', '徒步'],
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    },
  },
  {
    id: '2',
    userId: '1',
    targetUserId: '102',
    score: 88,
    status: 'pending',
    createdAt: '2025-01-14',
    targetUser: {
      id: '102',
      name: '陈思远',
      age: 28,
      education: '本科',
      income: '25-35万',
      height: 175,
      hobbies: ['音乐', '读书', '健身'],
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80',
    },
  },
  {
    id: '3',
    userId: '1',
    targetUserId: '103',
    score: 85,
    status: 'pending',
    createdAt: '2025-01-13',
    targetUser: {
      id: '103',
      name: '张明轩',
      age: 32,
      education: '博士',
      income: '40-50万',
      height: 180,
      hobbies: ['旅行', '高尔夫', '艺术'],
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    },
  },
  {
    id: '4',
    userId: '1',
    targetUserId: '104',
    score: 82,
    status: 'pending',
    createdAt: '2025-01-12',
    targetUser: {
      id: '104',
      name: '王博文',
      age: 29,
      education: '硕士',
      income: '28-38万',
      height: 172,
      hobbies: ['烹饪', '电影', '游戏'],
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    },
  },
  {
    id: '5',
    userId: '1',
    targetUserId: '105',
    score: 79,
    status: 'pending',
    createdAt: '2025-01-11',
    targetUser: {
      id: '105',
      name: '赵天宇',
      age: 31,
      education: '本科',
      income: '22-30万',
      height: 176,
      hobbies: ['篮球', '音乐', '科技'],
      avatar: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=400&q=80',
    },
  },
  {
    id: '6',
    userId: '1',
    targetUserId: '106',
    score: 76,
    status: 'pending',
    createdAt: '2025-01-10',
    targetUser: {
      id: '106',
      name: '李泽言',
      age: 27,
      education: '硕士',
      income: '20-28万',
      height: 173,
      hobbies: ['摄影', '猫', '咖啡'],
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    },
  },
  {
    id: '7',
    userId: '1',
    targetUserId: '107',
    score: 74,
    status: 'pending',
    createdAt: '2025-01-09',
    targetUser: {
      id: '107',
      name: '周子墨',
      age: 29,
      education: '硕士',
      income: '25-35万',
      height: 175,
      hobbies: ['旅行', '摄影', '美食'],
      avatar: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&q=80',
    },
  },
  {
    id: '8',
    userId: '1',
    targetUserId: '108',
    score: 72,
    status: 'pending',
    createdAt: '2025-01-08',
    targetUser: {
      id: '108',
      name: '吴俊豪',
      age: 33,
      education: '本科',
      income: '35-45万',
      height: 182,
      hobbies: ['高尔夫', '网球', '投资'],
      avatar: 'https://images.unsplash.com/photo-1500043357865-c6b88277108f?w=400&q=80',
    },
  },
];

export default function MatchPage() {
  const [matches, setMatches] = useState(mockMatches);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [layout, setLayout] = useState<'masonry' | 'grid' | 'list'>('masonry');

  const handleLike = (id: string) => {
    setMatches(matches.map(m => 
      m.id === id ? { ...m, status: 'liked' as const } : m
    ));
    setCurrentIndex(currentIndex + 1);
  };

  const handleDislike = (id: string) => {
    setMatches(matches.map(m => 
      m.id === id ? { ...m, status: 'disliked' as const } : m
    ));
    setCurrentIndex(currentIndex + 1);
  };

  const currentMatch = matches[currentIndex];

  return (
    <div className="min-h-screen bg-slate-50 pt-16">
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Header with layout toggle */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-light text-gray-800">为你推荐</h1>
          <div className="flex gap-2">
            <Button
              variant={layout === 'masonry' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLayout('masonry')}
              className="gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              瀑布流
            </Button>
            <Button
              variant={layout === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setLayout('grid')}
              className="gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 011-1.732V4a2 2 0 00-2-2H3a2 2 0 00-2 2v1.268A2 2 0 013 4h1.732V6a2 2 0 011 1.732V8a2 2 0 002 2h1.268A2 2 0 018 6H6.268V4a2 2 0 00-2-2H3z" />
              </svg>
              网格
            </Button>
          </div>
        </div>

        {/* Featured Match - Swipe Card */}
        <AnimatePresence mode="wait">
          {currentMatch && (
            <motion.div
              key={currentMatch.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-10"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-medium text-gray-800">今日推荐</h2>
                <span className="text-sm text-gray-500">
                  {currentIndex + 1} / {matches.length}
                </span>
              </div>
              
              <div className="max-w-md mx-auto">
                <PhotoCard
                  src={currentMatch.targetUser?.avatar || ''}
                  alt={currentMatch.targetUser?.name || ''}
                  title={`${currentMatch.targetUser?.name} · ${currentMatch.score}% 匹配`}
                  subtitle={`${currentMatch.targetUser?.age}岁 · ${currentMatch.targetUser?.education} · ${currentMatch.targetUser?.income}`}
                  likes={Math.floor(Math.random() * 500) + 100}
                  aspectRatio="portrait"
                  onClick={() => {}}
                  className="shadow-xl"
                />
                <div className="flex gap-4 mt-4">
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 h-14 text-lg border-2 border-gray-200 hover:border-red-400 hover:text-red-500"
                    onClick={() => handleDislike(currentMatch.id)}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </Button>
                  <Button
                    size="lg"
                    className="flex-1 h-14 text-lg bg-slate-800 hover:bg-slate-700"
                    onClick={() => handleLike(currentMatch.id)}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!currentMatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-medium text-gray-800 mb-2">今日推荐已看完</h3>
            <p className="text-gray-500 mb-6">明天再来发现新的缘分吧</p>
            <Button className="bg-slate-800 hover:bg-slate-700" onClick={() => {
              setCurrentIndex(0);
              setMatches(matches.map(m => ({ ...m, status: 'pending' as const })));
            }}>
              重新开始
            </Button>
          </motion.div>
        )}

        {/* More Matches Grid - Masonry Layout */}
        <div className="mt-12">
          <h2 className="text-lg font-medium text-gray-800 mb-4">更多推荐</h2>
          <UserGrid layout={layout}>
            {matches.slice(currentIndex + 1).map((match) => (
              <PhotoCard
                key={match.id}
                src={match.targetUser?.avatar || ''}
                alt={match.targetUser?.name || ''}
                title={`${match.targetUser?.name}`}
                subtitle={`${match.targetUser?.age}岁 · ${match.targetUser?.education}`}
                likes={Math.floor(Math.random() * 500) + 100}
                aspectRatio="portrait"
                onClick={() => handleLike(match.id)}
              />
            ))}
          </UserGrid>
        </div>
      </main>
    </div>
  );
}
