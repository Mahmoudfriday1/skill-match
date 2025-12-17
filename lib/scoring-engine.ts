// Career field definitions
export interface Career {
  id: string
  title: string
  description: string
  matchScore: number
  requiredSkills: string[]
  icon: string
}

// Course recommendations
export interface Course {
  id: string
  title: string
  platform: string
  level: "beginner" | "intermediate" | "advanced"
  duration: string
  isFree: boolean
  url: string
}

// Personality analysis
export interface PersonalityProfile {
  type: string
  traits: string[]
  strengths: string[]
  learningStyle: string
}

// Assessment results structure
export interface AssessmentResult {
  topCareer: Career
  alternativeCareers: Career[]
  personality: PersonalityProfile
  skillLevel: string
  recommendedCourses: Course[]
}

// Mock course database
const courseDatabase: Record<string, Course[]> = {
  programming: [
    {
      id: "html-css-basics",
      title: "أساسيات HTML و CSS",
      platform: "أكاديمية حسوب",
      level: "beginner",
      duration: "4 أسابيع",
      isFree: true,
      url: "#",
    },
    {
      id: "javascript-beginners",
      title: "JavaScript للمبتدئين",
      platform: "Udemy",
      level: "beginner",
      duration: "6 أسابيع",
      isFree: false,
      url: "#",
    },
    {
      id: "react-complete",
      title: "دورة React كاملة",
      platform: "Coursera",
      level: "intermediate",
      duration: "8 أسابيع",
      isFree: false,
      url: "#",
    },
  ],
  design: [
    {
      id: "ux-design-intro",
      title: "مقدمة في UX Design",
      platform: "Google Coursera",
      level: "beginner",
      duration: "5 أسابيع",
      isFree: true,
      url: "#",
    },
    {
      id: "ui-figma",
      title: "تصميم الواجهات باستخدام Figma",
      platform: "Udemy",
      level: "intermediate",
      duration: "4 أسابيع",
      isFree: false,
      url: "#",
    },
    {
      id: "design-thinking",
      title: "Design Thinking والإبداع",
      platform: "أكاديمية حسوب",
      level: "beginner",
      duration: "3 أسابيع",
      isFree: true,
      url: "#",
    },
  ],
  marketing: [
    {
      id: "digital-marketing-basics",
      title: "أساسيات التسويق الرقمي",
      platform: "Google Digital Garage",
      level: "beginner",
      duration: "6 أسابيع",
      isFree: true,
      url: "#",
    },
    {
      id: "social-media-marketing",
      title: "التسويق عبر وسائل التواصل",
      platform: "Udemy",
      level: "intermediate",
      duration: "5 أسابيع",
      isFree: false,
      url: "#",
    },
    {
      id: "content-marketing",
      title: "استراتيجيات التسويق بالمحتوى",
      platform: "HubSpot Academy",
      level: "intermediate",
      duration: "4 أسابيع",
      isFree: true,
      url: "#",
    },
  ],
  data: [
    {
      id: "python-data-analysis",
      title: "تحليل البيانات باستخدام Python",
      platform: "Coursera",
      level: "beginner",
      duration: "6 أسابيع",
      isFree: false,
      url: "#",
    },
    {
      id: "sql-database",
      title: "أساسيات SQL وقواعد البيانات",
      platform: "أكاديمية حسوب",
      level: "beginner",
      duration: "4 أسابيع",
      isFree: true,
      url: "#",
    },
    {
      id: "data-visualization",
      title: "تصور البيانات Data Visualization",
      platform: "Udacity",
      level: "intermediate",
      duration: "5 أسابيع",
      isFree: false,
      url: "#",
    },
  ],
}

// Career database with scoring weights
const careerDatabase: Record<string, Career[]> = {
  programming: [
    {
      id: "frontend-dev",
      title: "مطور واجهات أمامية Frontend Developer",
      description: "تصميم وتطوير واجهات المواقع والتطبيقات التي يتفاعل معها المستخدمون. يتطلب إبداع ومنطق معًا.",
      matchScore: 0,
      requiredSkills: ["HTML", "CSS", "JavaScript", "React"],
      icon: "code",
    },
    {
      id: "backend-dev",
      title: "مطور خلفي Backend Developer",
      description: "بناء الأنظمة والخوادم والقواعد البيانية التي تدعم التطبيقات. يركز على المنطق والأداء.",
      matchScore: 0,
      requiredSkills: ["Node.js", "Database", "APIs", "Security"],
      icon: "server",
    },
    {
      id: "fullstack-dev",
      title: "مطور متكامل Full Stack Developer",
      description: "الجمع بين تطوير الواجهات الأمامية والخلفية. مناسب للذين يحبون التنوع والتحدي.",
      matchScore: 0,
      requiredSkills: ["Frontend", "Backend", "Database", "DevOps"],
      icon: "layers",
    },
  ],
  design: [
    {
      id: "ui-designer",
      title: "مصمم واجهات UI Designer",
      description: "تصميم الواجهات المرئية للتطبيقات والمواقع. يحتاج لحس فني وإبداع عالي.",
      matchScore: 0,
      requiredSkills: ["Figma", "Adobe XD", "Color Theory", "Typography"],
      icon: "palette",
    },
    {
      id: "ux-designer",
      title: "مصمم تجربة مستخدم UX Designer",
      description: "تحسين تجربة المستخدم وجعل المنتجات سهلة الاستخدام. يجمع بين التفكير الإبداعي والتحليلي.",
      matchScore: 0,
      requiredSkills: ["User Research", "Wireframing", "Prototyping", "Testing"],
      icon: "users",
    },
    {
      id: "graphic-designer",
      title: "مصمم جرافيك Graphic Designer",
      description: "تصميم الشعارات والإعلانات والمحتوى البصري. مناسب للمبدعين والفنانين.",
      matchScore: 0,
      requiredSkills: ["Photoshop", "Illustrator", "Branding", "Visual Design"],
      icon: "image",
    },
  ],
  marketing: [
    {
      id: "digital-marketer",
      title: "مسوق رقمي Digital Marketer",
      description: "الترويج للمنتجات والخدمات عبر الإنترنت. يحتاج لإبداع وتحليل معًا.",
      matchScore: 0,
      requiredSkills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
      icon: "megaphone",
    },
    {
      id: "content-creator",
      title: "صانع محتوى Content Creator",
      description: "إنشاء محتوى جذاب على السوشيال ميديا والمدونات. مناسب للمبدعين.",
      matchScore: 0,
      requiredSkills: ["Writing", "Video Editing", "Social Media", "Storytelling"],
      icon: "video",
    },
    {
      id: "social-media-manager",
      title: "مدير وسائل التواصل Social Media Manager",
      description: "إدارة حسابات السوشيال ميديا وبناء المجتمعات. يتطلب تواصل وإبداع.",
      matchScore: 0,
      requiredSkills: ["Community Management", "Content Planning", "Analytics", "Design"],
      icon: "share-2",
    },
  ],
  data: [
    {
      id: "data-analyst",
      title: "محلل بيانات Data Analyst",
      description: "تحليل البيانات واستخراج الرؤى لدعم القرارات. يحتاج لتفكير منطقي وتحليلي.",
      matchScore: 0,
      requiredSkills: ["SQL", "Excel", "Python", "Data Visualization"],
      icon: "bar-chart",
    },
    {
      id: "data-scientist",
      title: "عالم بيانات Data Scientist",
      description: "بناء نماذج تعلم آلي وذكاء اصطناعي. يتطلب مهارات رياضية وبرمجية عالية.",
      matchScore: 0,
      requiredSkills: ["Python", "Machine Learning", "Statistics", "Deep Learning"],
      icon: "brain",
    },
    {
      id: "business-intelligence",
      title: "محلل ذكاء أعمال BI Analyst",
      description: "تحويل البيانات إلى تقارير ورؤى استراتيجية للأعمال.",
      matchScore: 0,
      requiredSkills: ["SQL", "Power BI", "Tableau", "Business Analysis"],
      icon: "trending-up",
    },
  ],
}

// Scoring algorithm
export function calculateResults(answers: Record<string, string>): AssessmentResult {
  const { field, experience, workStyle, thinking, learning } = answers

  // Determine base career field
  const careers = careerDatabase[field] || []

  // Calculate match scores based on answers
  const scoredCareers = careers.map((career) => {
    let score = 50 // Base score

    // Experience level adjustments
    if (experience === "advanced") score += 20
    if (experience === "intermediate") score += 10
    if (experience === "beginner") score += 0

    // Work style adjustments
    if (career.id.includes("frontend") || career.id.includes("ui")) {
      if (thinking === "creative" || thinking === "both") score += 15
    }

    if (career.id.includes("backend") || career.id.includes("data")) {
      if (thinking === "logical" || thinking === "both") score += 15
    }

    if (career.id.includes("fullstack") || career.id.includes("ux")) {
      if (thinking === "both") score += 20
    }

    // Work style preferences
    if (workStyle === "team") score += 5
    if (workStyle === "individual") score += 5

    // Learning style
    if (learning === "yes") score += 10
    if (learning === "sometimes") score += 5

    // Add some randomness for variety (±5 points)
    score += Math.random() * 10 - 5

    return { ...career, matchScore: Math.min(Math.round(score), 100) }
  })

  // Sort careers by match score
  scoredCareers.sort((a, b) => b.matchScore - a.matchScore)

  // Get personality profile
  const personality = determinePersonality(answers)

  // Get skill level
  const skillLevel = getSkillLevel(experience)

  // Get recommended courses
  const recommendedCourses = courseDatabase[field]?.slice(0, 3) || []

  return {
    topCareer: scoredCareers[0],
    alternativeCareers: scoredCareers.slice(1),
    personality,
    skillLevel,
    recommendedCourses,
  }
}

function determinePersonality(answers: Record<string, string>): PersonalityProfile {
  const { thinking, workStyle, learning } = answers

  let type = ""
  let traits: string[] = []
  let strengths: string[] = []
  let learningStyle = ""

  // Determine personality type
  if (thinking === "logical") {
    type = "المحلل الاستراتيجي"
    traits = ["منطقي", "منظم", "دقيق", "يحل المشكلات"]
    strengths = ["التفكير النقدي", "حل المشكلات المعقدة", "التحليل المنطقي"]
  } else if (thinking === "creative") {
    type = "المبدع الفني"
    traits = ["مبدع", "مبتكر", "خيالي", "يفكر خارج الصندوق"]
    strengths = ["الإبداع", "التصميم", "التفكير المبتكر"]
  } else {
    type = "المتوازن المتكامل"
    traits = ["متعدد المواهب", "مرن", "متوازن", "قابل للتكيف"]
    strengths = ["الجمع بين الإبداع والمنطق", "التكيف السريع", "التنوع"]
  }

  // Add work style traits
  if (workStyle === "team") {
    traits.push("اجتماعي")
    strengths.push("العمل الجماعي")
  } else if (workStyle === "individual") {
    traits.push("مستقل")
    strengths.push("العمل المستقل")
  } else {
    traits.push("متعاون")
    strengths.push("العمل في كلا البيئتين")
  }

  // Determine learning style
  if (learning === "yes") {
    learningStyle = "متعلم ذاتي - تحب التعلم المستقل واستكشاف الأشياء بنفسك"
  } else if (learning === "sometimes") {
    learningStyle = "متعلم مختلط - تفضل التوجيه أحيانًا والاستقلالية أحيانًا"
  } else {
    learningStyle = "متعلم موجه - تفضل التعلم مع مدرب أو من خلال دورات منظمة"
  }

  return {
    type,
    traits,
    strengths,
    learningStyle,
  }
}

function getSkillLevel(experience: string): string {
  switch (experience) {
    case "beginner":
      return "مبتدئ - ابدأ بالأساسيات وخذ وقتك في التعلم"
    case "intermediate":
      return "متوسط - لديك قاعدة جيدة، حان وقت التعمق"
    case "advanced":
      return "متقدم - جاهز لمشاريع معقدة ومتخصصة"
    default:
      return "مبتدئ"
  }
}
