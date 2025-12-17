"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Sparkles,
  Target,
  BookOpen,
  Award,
  Brain,
  Users,
  Code,
  Server,
  Layers,
  Palette,
  ImageIcon,
  Megaphone,
  Video,
  Share2,
  BarChart,
  TrendingUp,
  ExternalLink,
  Download,
  Home,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { calculateResults, type AssessmentResult } from "@/lib/scoring-engine"
import { Progress } from "@/components/ui/progress"

// Icon mapping
const iconMap: Record<string, any> = {
  code: Code,
  server: Server,
  layers: Layers,
  palette: Palette,
  users: Users,
  image: ImageIcon,
  megaphone: Megaphone,
  video: Video,
  "share-2": Share2,
  "bar-chart": BarChart,
  brain: Brain,
  "trending-up": TrendingUp,
}

export default function ResultsPage() {
  const router = useRouter()
  const [results, setResults] = useState<AssessmentResult | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Retrieve answers from localStorage
    const answersStr = localStorage.getItem("assessmentAnswers")
    if (!answersStr) {
      router.push("/assessment")
      return
    }

    const answers = JSON.parse(answersStr)
    const calculatedResults = calculateResults(answers)
    setResults(calculatedResults)
    setLoading(false)
  }, [router])

  if (loading || !results) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background via-accent/20 to-background">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <p className="text-lg text-muted-foreground">جاري تحليل نتائجك...</p>
        </div>
      </div>
    )
  }

  const CareerIcon = iconMap[results.topCareer.icon] || Target

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">
                SkillMatch
              </span>
            </div>
            <Button variant="outline" size="sm" onClick={() => router.push("/")} className="bg-transparent">
              <Home className="ml-2 w-4 h-4" />
              الرئيسية
            </Button>
          </div>
        </div>
      </header>

      {/* Results Content */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-5xl mx-auto">
          {/* Success Banner */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground mb-4 shadow-lg">
              <Award className="w-5 h-5" />
              <span className="font-bold">تم التحليل بنجاح</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">نتائج تحليل مهاراتك</h1>
            <p className="text-lg text-muted-foreground">بناءً على إجاباتك، إليك التوصيات المخصصة لك</p>
          </div>

          {/* Top Career Match */}
          <Card className="border-2 border-primary shadow-xl mb-6 bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardHeader className="text-center pb-4">
              <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
                <CareerIcon className="w-10 h-10 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl md:text-3xl font-bold mb-2 flex items-center justify-center gap-2">
                <Target className="w-6 h-6 text-primary" />
                المجال المناسب ليك
              </CardTitle>
              <div className="text-3xl font-bold text-primary mb-2">{results.topCareer.title}</div>
              <CardDescription className="text-base leading-relaxed">{results.topCareer.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">نسبة التطابق</span>
                    <span className="text-sm font-bold text-primary">{results.topCareer.matchScore}%</span>
                  </div>
                  <Progress value={results.topCareer.matchScore} className="h-3" />
                </div>

                <div>
                  <h4 className="font-bold mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-primary" />
                    المهارات المطلوبة
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {results.topCareer.requiredSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1.5 text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Alternative Careers */}
          {results.alternativeCareers.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Target className="w-6 h-6 text-secondary" />
                مسارات بديلة
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {results.alternativeCareers.map((career) => {
                  const Icon = iconMap[career.icon] || Target
                  return (
                    <Card key={career.id} className="border-2 hover:border-secondary/50 transition-all">
                      <CardHeader>
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-6 h-6 text-secondary" />
                          </div>
                          <div className="flex-grow">
                            <CardTitle className="text-lg mb-2">{career.title}</CardTitle>
                            <CardDescription className="text-sm">{career.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium">نسبة التطابق</span>
                          <span className="text-sm font-bold text-secondary">{career.matchScore}%</span>
                        </div>
                        <Progress value={career.matchScore} className="h-2" />
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {/* Personality Analysis */}
          <Card className="border-2 mb-6 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Brain className="w-6 h-6 text-primary" />
                تحليل شخصيتك
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-xl mb-2 text-primary">{results.personality.type}</h3>
              </div>

              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Users className="w-4 h-4 text-secondary" />
                  سماتك الشخصية
                </h4>
                <div className="flex flex-wrap gap-2">
                  {results.personality.traits.map((trait, index) => (
                    <Badge key={index} className="px-3 py-1.5 bg-primary/10 text-primary hover:bg-primary/20">
                      {trait}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-secondary" />
                  نقاط قوتك
                </h4>
                <ul className="space-y-2">
                  {results.personality.strengths.map((strength, index) => (
                    <li key={index} className="flex items-center gap-2 text-muted-foreground">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-secondary" />
                  أسلوب التعلم
                </h4>
                <p className="text-muted-foreground leading-relaxed">{results.personality.learningStyle}</p>
              </div>
            </CardContent>
          </Card>

          {/* Skill Level */}
          <Card className="border-2 mb-6 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" />
                مستوى مهارتك
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg text-muted-foreground leading-relaxed">{results.skillLevel}</p>
            </CardContent>
          </Card>

          {/* Recommended Courses */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary" />
              الكورسات المقترحة ليك
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              {results.recommendedCourses.map((course) => (
                <Card key={course.id} className="border-2 hover:border-primary/50 transition-all">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge
                        variant={
                          course.level === "beginner"
                            ? "default"
                            : course.level === "intermediate"
                              ? "secondary"
                              : "outline"
                        }
                        className="flex-shrink-0"
                      >
                        {course.level === "beginner" ? "مبتدئ" : course.level === "intermediate" ? "متوسط" : "متقدم"}
                      </Badge>
                      {course.isFree && (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                          مجاني
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-snug">{course.title}</CardTitle>
                    <CardDescription className="text-sm">{course.platform}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{course.duration}</span>
                      <Button size="sm" variant="ghost" className="text-primary">
                        <ExternalLink className="mr-2 w-4 h-4" />
                        عرض
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button size="lg" className="w-full sm:w-auto" onClick={() => router.push("/assessment")}>
              <Sparkles className="ml-2 w-5 h-5" />
              إعادة الاختبار
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto bg-transparent"
              onClick={() => window.print()}
            >
              <Download className="ml-2 w-5 h-5" />
              تحميل النتائج
            </Button>
          </div>
        </div>
      </div>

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
