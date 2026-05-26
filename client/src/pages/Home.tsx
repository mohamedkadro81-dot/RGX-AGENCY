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
      <section id="services" className="py-16 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-3 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              خدماتنا
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto gold-line-animated"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Service 1 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-6 hover-lift h-full">
                <div className="mb-4 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/social-media-service-nCvJMAm2atqs2DiuYkiUoE.webp"
                      alt="Social Media"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">السوشيال ميديا</h3>
                <p className="text-sm text-muted-foreground text-center">
                  إدارة احترافية لحساباتك مع محتوى جذاب وفعال
                </p>
              </div>
            </div>

            {/* Service 2 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-6 hover-lift h-full">
                <div className="mb-4 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/branding-service-QKr3YKBhv3vk8ojW3SjyuZ.webp"
                      alt="Branding"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">بناء العلامات</h3>
                <p className="text-sm text-muted-foreground text-center">
                  هويات بصرية قوية وفريدة تعكس قيمتك
                </p>
              </div>
            </div>

            {/* Service 3 */}
            <div className={`group transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
              <div className="bg-background rounded-lg p-6 hover-lift h-full">
                <div className="mb-4 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-all duration-300">
                    <img 
                      src="https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/digital-marketing-service-eLYWBevy9N4fAuM53W2XbU.webp"
                      alt="Digital Marketing"
                      className="w-16 h-16 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-2 text-center">التسويق الرقمي</h3>
                <p className="text-sm text-muted-foreground text-center">
                  استراتيجيات متقدمة تحقق نتائج قابلة للقياس
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 relative overflow-hidden">
        {/* Background */}
        <div 
          className="absolute inset-0 z-0 opacity-20"
          style={{
            backgroundImage: 'url(https://d2xsxph8kpxj0f.cloudfront.net/310519663693440045/UB94rTFUBqdBWDhdp4c3C5/about-bg-mes7REmW2ZfpuqPRBoYXMS.webp)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>

        <div className="container relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              من نحن
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto mb-6 gold-line-animated"></div>
            <p className={`text-base text-muted-foreground transition-all duration-700 delay-200 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              وكالة تسويق رقمية متخصصة في بناء العلامات التجارية القوية وإدارة حسابات التواصل الاجتماعي. فريقنا يعمل على تحويل رؤيتك إلى واقع ملموس.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-3 transition-all duration-700 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
              تواصل معنا
            </h2>
            <div className="w-16 h-1 bg-accent mx-auto gold-line-animated"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
            {/* Email */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-1' : 'opacity-0'}`}>
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <Mail className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground">info@rgxagency.com</p>
            </div>

            {/* Phone */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-2' : 'opacity-0'}`}>
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground">+966 50 123 4567</p>
            </div>

            {/* Location */}
            <div className={`text-center transition-all duration-700 ${isLoaded ? 'animate-fade-in-up stagger-3' : 'opacity-0'}`}>
              <div className="w-14 h-14 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 hover:bg-accent/20 transition-all duration-300 cursor-pointer">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <p className="text-sm text-muted-foreground">الرياض، السعودية</p>
            </div>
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
