"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { ArrowRight, ArrowLeft, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

// Define the question structure
interface Question {
  id: string
  question: string
  options: { value: string; label: string }[]
  category: "field" | "experience" | "workStyle" | "thinking" | "learning"
}

// Assessment questions in Arabic
const questions: Question[] = [
  {
    id: "field",
    question: "ما المجال اللي بتميل ليه أكتر؟",
    options: [
      { value: "programming", label: "البرمجة" },
      { value: "design", label: "التصميم" },
      { value: "marketing", label: "التسويق" },
      { value: "data", label: "تحليل البيانات" },
    ],
    category: "field",
  },
  {
    id: "experience",
    question: "مستوى خبرتك في الكمبيوتر؟",
    options: [
      { value: "beginner", label: "مبتدئ" },
      { value: "intermediate", label: "متوسط" },
      { value: "advanced", label: "متقدم" },
    ],
    category: "experience",
  },
  {
    id: "workStyle",
    question: "بتحب تشتغل إزاي؟",
    options: [
      { value: "team", label: "فريق" },
      { value: "individual", label: "فردي" },
      { value: "both", label: "الاثنين" },
    ],
    category: "workStyle",
  },
  {
    id: "thinking",
    question: "بتحب الحلول المنطقية ولا الإبداعية؟",
    options: [
      { value: "logical", label: "منطقية" },
      { value: "creative", label: "إبداعية" },
      { value: "both", label: "الاثنين" },
    ],
    category: "thinking",
  },
  {
    id: "learning",
    question: "هل بتحب تتعلم ذاتيًا؟",
    options: [
      { value: "yes", label: "نعم" },
      { value: "sometimes", label: "أحيانًا" },
      { value: "no", label: "لا" },
    ],
    category: "learning",
  },
]

export default function AssessmentPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const currentQuestion = questions[currentStep]
  const progress = ((currentStep + 1) / questions.length) * 100
  const isLastQuestion = currentStep === questions.length - 1

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: value }))
  }

  const handleNext = () => {
    if (isLastQuestion) {
      // Store answers and navigate to results
      localStorage.setItem("assessmentAnswers", JSON.stringify(answers))
      router.push("/results")
    } else {
      setCurrentStep((prev) => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }

  const canProceed = answers[currentQuestion.id] !== undefined

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-l from-primary to-secondary bg-clip-text text-transparent">
              SkillMatch
            </span>
          </div>
        </div>
      </header>

      {/* Assessment Content */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* Progress Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-muted-foreground">
                السؤال {currentStep + 1} من {questions.length}
              </span>
              <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-3" />
          </div>

          {/* Question Card */}
          <Card className="border-2 shadow-xl">
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-primary">{currentStep + 1}</span>
              </div>
              <CardTitle className="text-2xl md:text-3xl font-bold mb-2">{currentQuestion.question}</CardTitle>
              <CardDescription className="text-base">اختر الإجابة الأقرب لك</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4 pb-8">
              <RadioGroup value={answers[currentQuestion.id] || ""} onValueChange={handleAnswer} className="space-y-3">
                {currentQuestion.options.map((option) => (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 space-x-reverse p-5 rounded-xl border-2 cursor-pointer transition-all hover:border-primary/50 hover:bg-accent/50 ${
                      answers[currentQuestion.id] === option.value
                        ? "border-primary bg-primary/5 shadow-md"
                        : "border-border bg-card"
                    }`}
                    onClick={() => handleAnswer(option.value)}
                  >
                    <RadioGroupItem value={option.value} id={option.value} className="flex-shrink-0" />
                    <Label htmlFor={option.value} className="flex-grow text-lg font-medium cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="w-32 bg-transparent"
            >
              <ArrowLeft className="ml-2 w-5 h-5" />
              رجوع
            </Button>

            <Button size="lg" onClick={handleNext} disabled={!canProceed} className="w-32">
              {isLastQuestion ? "النتائج" : "التالي"}
              <ArrowRight className="mr-2 w-5 h-5" />
            </Button>
          </div>

          {/* Help Text */}
          <p className="text-center text-sm text-muted-foreground mt-6">{!canProceed && "اختر إجابة للمتابعة"}</p>
        </div>
      </div>
    </div>
  )
}
