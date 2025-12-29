import { QuizQuestion, GradeInfo, Grade } from '@/types/quiz';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    category: 'Website',
    question: 'Apakah bisnis Anda sudah punya website?',
    options: [
      { text: 'Belum ada', points: 0 },
      { text: 'Ada tapi jarang diupdate', points: 5 },
      { text: 'Ada dan aktif diupdate', points: 10 },
    ],
  },
  {
    id: 2,
    category: 'SEO',
    question: 'Apakah website Anda muncul di halaman pertama Google untuk keyword utama?',
    options: [
      { text: 'Tidak tahu', points: 0 },
      { text: 'Tidak / halaman 2+', points: 3 },
      { text: 'Ya, halaman 1', points: 10 },
    ],
  },
  {
    id: 3,
    category: 'Social Media',
    question: 'Berapa platform social media yang aktif dikelola?',
    options: [
      { text: 'Tidak ada', points: 0 },
      { text: '1 platform', points: 5 },
      { text: '2-3 platform', points: 8 },
      { text: '4+ platform dengan strategi', points: 10 },
    ],
  },
  {
    id: 4,
    category: 'Content Marketing',
    question: 'Seberapa sering membuat konten (blog/video/post)?',
    options: [
      { text: 'Tidak pernah', points: 0 },
      { text: 'Kadang-kadang', points: 3 },
      { text: '1-2x seminggu', points: 7 },
      { text: 'Setiap hari dengan calendar', points: 10 },
    ],
  },
  {
    id: 5,
    category: 'Paid Advertising',
    question: 'Apakah menjalankan iklan berbayar (Google/Meta Ads)?',
    options: [
      { text: 'Tidak pernah', points: 0 },
      { text: 'Pernah coba tapi stop', points: 3 },
      { text: 'Jalan tapi tidak optimal', points: 6 },
      { text: 'Jalan dengan ROI tracking', points: 10 },
    ],
  },
  {
    id: 6,
    category: 'Email Marketing',
    question: 'Apakah punya database email customer?',
    options: [
      { text: 'Tidak ada', points: 0 },
      { text: 'Ada tapi tidak digunakan', points: 3 },
      { text: 'Ada dan kirim newsletter', points: 7 },
      { text: 'Ada dengan automation', points: 10 },
    ],
  },
  {
    id: 7,
    category: 'Analytics',
    question: 'Apakah tracking performa digital marketing?',
    options: [
      { text: 'Tidak tracking sama sekali', points: 0 },
      { text: 'Lihat sesekali', points: 3 },
      { text: 'Weekly review', points: 7 },
      { text: 'Daily dashboard + optimization', points: 10 },
    ],
  },
  {
    id: 8,
    category: 'Customer Journey',
    question: 'Apakah punya funnel/customer journey yang jelas?',
    options: [
      { text: 'Tidak tahu apa itu', points: 0 },
      { text: 'Tahu tapi belum implement', points: 3 },
      { text: 'Ada basic funnel', points: 7 },
      { text: 'Full funnel dengan automation', points: 10 },
    ],
  },
  {
    id: 9,
    category: 'Team/Resource',
    question: 'Siapa yang handle digital marketing?',
    options: [
      { text: 'Tidak ada dedicated', points: 0 },
      { text: 'Owner sendiri (part-time)', points: 3 },
      { text: '1 staff dedicated', points: 7 },
      { text: 'Team/Agency', points: 10 },
    ],
  },
  {
    id: 10,
    category: 'Budget',
    question: 'Berapa budget digital marketing per bulan?',
    options: [
      { text: 'Tidak ada budget', points: 0 },
      { text: '< Rp 1 juta', points: 3 },
      { text: 'Rp 1-5 juta', points: 6 },
      { text: 'Rp 5-20 juta', points: 8 },
      { text: '> Rp 20 juta', points: 10 },
    ],
  },
];

export const gradeInfoMap: Record<Grade, GradeInfo> = {
  beginner: {
    grade: 'beginner',
    label: 'Beginner',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    borderColor: 'border-red-500',
    minScore: 0,
    maxScore: 20,
    description: 'Bisnis Anda masih di tahap awal dalam digital marketing. Perlu membangun fondasi yang kuat.',
  },
  basic: {
    grade: 'basic',
    label: 'Basic',
    color: 'text-orange-600',
    bgColor: 'bg-orange-100',
    borderColor: 'border-orange-500',
    minScore: 21,
    maxScore: 40,
    description: 'Sudah ada beberapa inisiatif digital marketing, tapi perlu strategi yang lebih terstruktur.',
  },
  intermediate: {
    grade: 'intermediate',
    label: 'Intermediate',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
    borderColor: 'border-yellow-500',
    minScore: 41,
    maxScore: 60,
    description: 'Digital marketing sudah berjalan dengan cukup baik. Saatnya optimasi untuk hasil maksimal.',
  },
  advanced: {
    grade: 'advanced',
    label: 'Advanced',
    color: 'text-lime-600',
    bgColor: 'bg-lime-100',
    borderColor: 'border-lime-500',
    minScore: 61,
    maxScore: 80,
    description: 'Strategi digital marketing sudah matang. Fokus pada scaling dan advanced tactics.',
  },
  expert: {
    grade: 'expert',
    label: 'Expert',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-500',
    minScore: 81,
    maxScore: 100,
    description: 'Selamat! Digital marketing Anda sudah di level expert. Terus inovasi untuk stay ahead.',
  },
};

export const categoryIcons: Record<string, string> = {
  'Website': '🌐',
  'SEO': '🔍',
  'Social Media': '📱',
  'Content Marketing': '📝',
  'Paid Advertising': '💰',
  'Email Marketing': '📧',
  'Analytics': '📊',
  'Customer Journey': '🗺️',
  'Team/Resource': '👥',
  'Budget': '💵',
};
