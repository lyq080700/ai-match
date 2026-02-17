import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Avatar } from '@/components/Avatar';
import { Button } from '@/components/ui/button';
import { Match, User } from '@/types/api';

interface MatchCardProps {
  match: Match & { targetUser?: User };
  onLike?: () => void;
  onDislike?: () => void;
}

export function MatchCard({ match, onLike, onDislike }: MatchCardProps) {
  const user = match.targetUser;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="p-0">
        <div className="aspect-square relative bg-muted">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl text-muted-foreground">
              {user?.name?.charAt(0) || '?'}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{user?.name || '匿名'}</h3>
          <span className="text-sm text-muted-foreground">
            {match.score}% 匹配
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          {user?.age ? `${user.age}岁` : ''}
          {user?.education ? ` · ${user.education}` : ''}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={onDislike}
        >
          不喜欢
        </Button>
        <Button
          className="flex-1"
          onClick={onLike}
        >
          喜欢
        </Button>
      </CardFooter>
    </Card>
  );
}
