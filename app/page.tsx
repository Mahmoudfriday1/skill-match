"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Target, BookOpen, TrendingUp, CheckCircle2, Users } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">
              SkillMatch
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              المميزات
            </a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
              كيف يعمل
            </a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">
              آراء المستخدمين
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">منصة ذكية لاكتشاف المواهب</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-l from-primary via-secondary to-primary bg-clip-text text-transparent leading-tight">
            اكتشف مهاراتك الحقيقية
            <br />
            وابدأ مسارك المهني
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            منصة SkillMatch تساعدك على فهم شخصيتك، اكتشاف مهاراتك التقنية والشخصية، والحصول على توصيات مخصصة للمسارات
            المهنية والكورسات المناسبة لك
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
              onClick={() => router.push("/assessment")}
            >
              <Sparkles className="ml-2 w-5 h-5" />
              ابدأ الاختبار الآن
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 py-6 bg-transparent">
              <BookOpen className="ml-2 w-5 h-5" />
              تعرف على المزيد
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">+5000</div>
              <div className="text-sm text-muted-foreground">طالب مسجل</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-1">+50</div>
              <div className="text-sm text-muted-foreground">مسار مهني</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-1">95%</div>
              <div className="text-sm text-muted-foreground">نسبة الرضا</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-16 md:py-24 bg-accent/30 rounded-3xl my-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">كيف يعمل SkillMatch؟</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              ثلاث خطوات بسيطة لاكتشاف مسارك المهني المثالي
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">١. أجب على الأسئلة</h3>
                <p className="text-muted-foreground leading-relaxed">
                  أجب على مجموعة من الأسئلة المصممة لفهم شخصيتك ومهاراتك واهتماماتك
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-secondary/50 transition-all hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">٢. تحليل ذكي</h3>
                <p className="text-muted-foreground leading-relaxed">
                  نظامنا الذكي يحلل إجاباتك ويقيّم مهاراتك بدقة لتحديد أفضل المسارات المهنية
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">٣. احصل على التوصيات</h3>
                <p className="text-muted-foreground leading-relaxed">
                  استلم تقريرًا مفصلاً بالمسارات المهنية والكورسات والفرص المناسبة لك
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">لماذا SkillMatch؟</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">منصة شاملة لدعمك في رحلتك المهنية</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">تحليل شامل للشخصية</h3>
                <p className="text-muted-foreground">نقيّم سماتك الشخصية وأسلوب تعلمك لنوفر توصيات دقيقة ومخصصة</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">مسارات مهنية متنوعة</h3>
                <p className="text-muted-foreground">
                  أكثر من 50 مسار مهني في البرمجة، التصميم، التسويق، وتحليل البيانات
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">كورسات مجانية ومدفوعة</h3>
                <p className="text-muted-foreground">نوصي بأفضل الكورسات من منصات عالمية تناسب مستواك واهتماماتك</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all">
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">فرص تدريب ووظائف</h3>
                <p className="text-muted-foreground">اكتشف فرص التدريب والوظائف المناسبة للمبتدئين في مجالك</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="container mx-auto px-4 py-16 md:py-24 bg-accent/30 rounded-3xl my-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">ماذا يقول مستخدمونا</h2>
            <p className="text-lg text-muted-foreground">آلاف الطلاب حققوا أهدافهم المهنية مع SkillMatch</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold">أحمد محمد</div>
                    <div className="text-sm text-muted-foreground">طالب هندسة</div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "SkillMatch ساعدني أكتشف إني مناسب لمجال تطوير الويب. الآن أنا أتعلم React وحصلت على تدريب!"
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <div className="font-bold">سارة علي</div>
                    <div className="text-sm text-muted-foreground">خريجة حديثة</div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "التقرير كان دقيق جدًا! اكتشفت إني أحب التصميم أكثر من البرمجة، ودلوقتي بشتغل UX Designer"
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold">خالد حسن</div>
                    <div className="text-sm text-muted-foreground">مبتدئ في البرمجة</div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "الكورسات اللي نصحني بيها النظام كانت مثالية لمستواي. تعلمت Python في 3 شهور بس!"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">جاهز لاكتشاف مسارك المهني؟</h2>
          <p className="text-lg text-muted-foreground mb-8">
            ابدأ الاختبار الآن واحصل على تحليل مفصل لمهاراتك وشخصيتك في دقائق
          </p>
          <Button
            size="lg"
            className="text-lg px-10 py-6 shadow-xl hover:shadow-2xl transition-all"
            onClick={() => router.push("/assessment")}
          >
            <Sparkles className="ml-2 w-5 h-5" />
            ابدأ الاختبار المجاني
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold">SkillMatch</span>
            </div>
            <div className="text-sm text-muted-foreground">© 2025 SkillMatch. جميع الحقوق محفوظة.</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
