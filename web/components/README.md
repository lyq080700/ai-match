# 组件文档

## UI 组件 (components/ui/)

基于 shadcn/ui 的基础组件，详见 [shadcn/ui 文档](https://ui.shadcn.com)。

### Button

```tsx
import { Button } from '@/components/ui/button';

<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
```

### Input

```tsx
import { Input } from '@/components/ui/input';

<Input placeholder="请输入..." />
```

### Card

```tsx
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';

<Card>
  <CardHeader>标题</CardHeader>
  <CardContent>内容</CardContent>
  <CardFooter>底部</CardFooter>
</Card>
```

## 业务组件 (components/)

### Avatar

头像组件，支持不同尺寸。

```tsx
import { Avatar } from '@/components/Avatar';

<Avatar src="/avatar.jpg" alt="用户头像" size="md" />
```

Props:
- `src?: string` - 头像图片 URL
- `alt: string` - 替代文本
- `size?: 'sm' | 'md' | 'lg'` - 尺寸大小
- `className?: string` - 自定义类名

### MatchCard

匹配卡片组件，用于展示推荐对象。

```tsx
import { MatchCard } from '@/components/MatchCard';

<MatchCard 
  match={matchData} 
  onLike={() => handleLike()} 
  onDislike={() => handleDislike()} 
/>
```

Props:
- `match: Match & { targetUser?: User }` - 匹配数据
- `onLike?: () => void` - 喜欢回调
- `onDislike?: () => void` - 不喜欢回调
