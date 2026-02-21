import Link from 'next/link';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/admin/members', label: '会员管理' },
  { href: '/admin/match', label: '匹配管理' },
  { href: '/admin/feedback', label: '反馈管理' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/admin" className="text-xl font-semibold text-slate-800">
                AI Match 管理后台
              </Link>
              <nav className="flex gap-6">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'text-sm font-medium transition-colors hover:text-slate-600',
                      'text-slate-600'
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <Link
              href="/"
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              返回首页
            </Link>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
