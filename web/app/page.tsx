import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1920&q=80")',
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white" />
        
        {/* Content */}
        <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 tracking-wide font-lexend">
            AI Match
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light leading-relaxed font-source">
            用科技遇见爱情 · 智能匹配，与你灵魂契合的人
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/profile">
              <Button size="lg" className="bg-white text-gray-900 hover:bg-white/90 px-8">
                开始寻找
              </Button>
            </Link>
            <Link href="/match">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/20 px-8"
              >
                查看推荐
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-light text-center text-gray-800 mb-16">
            为什么选择我们
          </h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-slate-800 mb-3">智能匹配</h3>
              <p className="text-slate-500 leading-relaxed">
                AI 算法分析性格、兴趣、价值观，为你找到最契合的TA
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-slate-800 mb-3">真实可靠</h3>
              <p className="text-slate-500 leading-relaxed">
                严格实名认证，确保每位用户都是真实可靠的寻爱者
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-slate-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-slate-800 mb-3">隐私保护</h3>
              <p className="text-slate-500 leading-relaxed">
                完善的隐私保护机制，你的故事只与对的人分享
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-light text-slate-700 mb-2">10万+</div>
              <div className="text-slate-500">注册用户</div>
            </div>
            <div>
              <div className="text-4xl font-light text-slate-700 mb-2">5万+</div>
              <div className="text-slate-500">成功配对</div>
            </div>
            <div>
              <div className="text-4xl font-light text-slate-700 mb-2">98%</div>
              <div className="text-slate-500">满意度</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div 
          className="max-w-4xl mx-auto rounded-3xl overflow-hidden relative h-80"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-slate-800/90 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h2 className="text-3xl font-light mb-4">准备好遇见你的TA了吗？</h2>
              <p className="text-white/80 mb-8">立即开始你的寻爱之旅</p>
              <Link href="/profile">
                <Button size="lg" className="bg-white text-slate-800 hover:bg-white/90 px-8">
                  立即开始
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-white/60">© 2025 AI Match. 用科技遇见爱情.</p>
        </div>
      </footer>
    </div>
  );
}
