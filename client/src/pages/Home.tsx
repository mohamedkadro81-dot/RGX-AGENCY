import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Palette, TrendingUp, Mail, Phone, MapPin } from 'lucide-react';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border transition-all duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="text-2xl font-bold text-accent">RGX <span className="text-sm text-muted-foreground">AGENCY</span></div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm hover-gold">الخدمات</a>
            <a href="#about" className="text-sm hover-gold">من نحن</a>
            <a href="#contact" className="text-sm hover-gold">اتصل بنا</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/hero-bg-SxtTiMA9Qwh5wVSUeiWyHY.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Content */}
        <div className="container relative z-10 flex flex-col items-center justify-center text-center">
          {/* Logo Animation */}
          <div className={`mb-8 transition-all duration-700 ${isLoaded ? 'animate-rotate-in' : 'opacity-0'}`}>
            <div className="w-full mx-auto flex items-center justify-center flex-col">
              <div className="text-6xl font-bold text-accent animate-float">RGX</div>
              <div className="text-xl text-muted-foreground animate-float" style={{ animationDelay: '0.1s' }}>AGENCY</div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'}`}>
            <span className="text-accent">تحويل</span> علامتك التجارية
          </h1>

          {/* Subtitle */}
          <p className={`text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl transition-all duration-700 delay-200 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0 translate-y-10'}`}>
            نحن متخصصون في التسويق الرقمي وبناء العلامات التجارية القوية عبر وسائل التواصل الاجتماعي
          </p>

          {/* CTA Button */}
          <div className={`transition-all duration-700 delay-300 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0 translate-y-10'}`}>
            <Button 
              size="lg" 
              className="bg-accent text-accent-foreground hover:bg-accent/90 hover-lift gap-2"
            >
              ابدأ الآن <ArrowRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className={`absolute bottom-8 transition-all duration-700 ${isLoaded ? 'animate-float' : 'opacity-0'}`}>
            <div className="w-6 h-10 border-2 border-accent rounded-full flex items-center justify-center">
              <div className="w-1 h-2 bg-accent rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              خدماتنا المتميزة
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto gold-line-animated"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-8 hover-lift h-full">
                <div className="mb-6 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/social-media-service-nCvJMAm2atqs2DiuYkiUoE.webp"
                      alt="Social Media"
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">التسويق عبر السوشيال ميديا</h3>
                <p className="text-muted-foreground text-center">
                  إدارة احترافية لحساباتك على جميع منصات التواصل الاجتماعي مع محتوى جذاب وفعال
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-8 hover-lift h-full">
                <div className="mb-6 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/branding-service-QKr3YKBhv3vk8ojW3SjyuZ.webp"
                      alt="Branding"
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">بناء العلامات التجارية</h3>
                <p className="text-muted-foreground text-center">
                  نصمم هويات بصرية قوية وفريدة تعكس قيم علامتك التجارية وتميزك عن المنافسين
                </p>
              </div>
            </div>

            {/* Service 3 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-8 hover-lift h-full">
                <div className="mb-6 flex justify-center">
                  <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/digital-marketing-service-eLYWBevy9N4fAuM53W2XbU.webp"
                      alt="Digital Marketing"
                      className="w-20 h-20 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-center">التسويق الإلكتروني</h3>
                <p className="text-muted-foreground text-center">
                  استراتيجيات تسويقية متقدمة تزيد من وعي العملاء بعلامتك وتحقق نتائج قابلة للقياس
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 relative overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 z-0 opacity-30"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/about-bg-mes7REmW2ZfpuqPRBoYXMS.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>

        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className={`text-4xl md:text-5xl font-bold mb-8 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              من نحن
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-8 gold-line-animated"></div>
            <p className={`text-lg text-muted-foreground mb-6 transition-all duration-700 delay-200 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              RGX AGENCY هي وكالة تسويق رقمية متخصصة في بناء العلامات التجارية القوية وإدارة حسابات التواصل الاجتماعي بكفاءة عالية. نحن نؤمن بأن كل علامة تجارية تستحق أن تُسمع وترى بشكل واضح في السوق الرقمي.
            </p>
            <p className={`text-lg text-muted-foreground transition-all duration-700 delay-300 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
              فريقنا من الخبراء يعمل بشغف لتحويل رؤيتك إلى واقع ملموس من خلال استراتيجيات مبتكرة وتنفيذ احترافي.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              تواصل معنا
            </h2>
            <div className="w-20 h-1 bg-accent mx-auto gold-line-animated"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {/* Email */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <Mail className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-bold mb-2">البريد الإلكتروني</h3>
              <p className="text-muted-foreground">info@rgxagency.com</p>
            </div>

            {/* Phone */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <Phone className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-bold mb-2">الهاتف</h3>
              <p className="text-muted-foreground">+966 50 123 4567</p>
            </div>

            {/* Location */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4 group hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <MapPin className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-bold mb-2">الموقع</h3>
              <p className="text-muted-foreground">الرياض، المملكة العربية السعودية</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`mt-16 max-w-2xl mx-auto transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-4' : 'opacity-0'}`}>
            <form className="bg-background rounded-lg p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">الاسم</label>
                <input 
                  type="text" 
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                  placeholder="أدخل اسمك"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
                <input 
                  type="email" 
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                  placeholder="أدخل بريدك الإلكتروني"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">الرسالة</label>
                <textarea 
                  rows={5}
                  className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-300"
                  placeholder="أدخل رسالتك"
                ></textarea>
              </div>
              <Button 
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 hover-lift"
              >
                إرسال الرسالة
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-8">
        <div className="container text-center text-muted-foreground">
          <p>&copy; 2026 RGX AGENCY. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
