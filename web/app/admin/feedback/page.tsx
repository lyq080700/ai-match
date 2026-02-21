'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const mockMatches = [
  { id: '1', memberName: '林诗雨', targetName: '张明轩', score: 92 },
  { id: '2', memberName: '陈思远', targetName: '王博文', score: 88 },
];

const feedbackOptions = [
  { value: 'very_satisfied', label: '非常满意', emoji: '😍' },
  { value: 'satisfied', label: '满意', emoji: '😊' },
  { value: 'neutral', label: '一般', emoji: '😐' },
  { value: 'dissatisfied', label: '不满意', emoji: '😕' },
  { value: 'very_dissatisfied', label: '非常不满意', emoji: '😞' },
];

export default function FeedbackPage() {
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [feedback, setFeedback] = useState({
    result: '',
    score: 0,
    remark: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedMatch || !feedback.result) return;
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setSelectedMatch(null);
    setFeedback({ result: '', score: 0, remark: '' });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">反馈管理</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">选择匹配对</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockMatches.map((match) => (
                <button
                  key={match.id}
                  onClick={() => setSelectedMatch(match.id)}
                  className={`w-full p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    selectedMatch === match.id
                      ? 'border-slate-800 bg-slate-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-slate-800">
                        {match.memberName} ↔ {match.targetName}
                      </div>
                      <div className="text-sm text-slate-500">匹配分: {match.score}分</div>
                    </div>
                    {selectedMatch === match.id && (
                      <svg className="w-5 h-5 text-slate-800" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">提交反馈</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">相亲结果 *</label>
              <div className="grid grid-cols-5 gap-2">
                {feedbackOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFeedback({ ...feedback, result: option.value })}
                    className={`p-3 rounded-lg border text-center transition-colors cursor-pointer ${
                      feedback.result === option.value
                        ? 'border-slate-800 bg-slate-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{option.emoji}</div>
                    <div className="text-xs text-slate-600">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">评分 (1-10)</label>
              <Input
                type="number"
                min={1}
                max={10}
                value={feedback.score || ''}
                onChange={(e) => setFeedback({ ...feedback, score: parseInt(e.target.value) || 0 })}
                placeholder="请输入评分"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">备注</label>
              <textarea
                value={feedback.remark}
                onChange={(e) => setFeedback({ ...feedback, remark: e.target.value })}
                placeholder="添加备注说明..."
                rows={4}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-800 resize-none"
              />
            </div>

            <Button
              className="w-full bg-slate-800 hover:bg-slate-700"
              onClick={handleSubmit}
              disabled={!selectedMatch || !feedback.result || isSubmitting}
            >
              {isSubmitting ? '提交中...' : '提交反馈'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
