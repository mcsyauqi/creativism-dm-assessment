# Digital Marketing Assessment - Creativism

Quiz assessment untuk mengukur kematangan digital marketing bisnis Anda.

## Features

- **Multi-Step Quiz Form**: 10 pertanyaan terstruktur covering website, SEO, social media, content marketing, paid advertising, email marketing, analytics, customer journey, team/resource, dan budget
- **Scoring System**: Score 0-100 dengan 5 grade levels (Beginner, Basic, Intermediate, Advanced, Expert)
- **AI Personalized Report**: Generate rekomendasi personalisasi menggunakan Claude AI
- **Results Page**: Visualisasi score dengan gauge chart, breakdown per kategori, dan action plan 30-60-90 hari
- **Lead Capture**: Integrasi dengan Zapier webhook untuk lead generation

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI**: Claude API (Anthropic)
- **Integrations**: Zapier Webhook

## Design System

- **Primary Color**: #2982BA
- **Secondary Color**: #FFAD00
- **Font**: Inter

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-repo/creativism-dm-assessment.git
cd creativism-dm-assessment
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Then edit `.env.local` with your API keys:
```
ANTHROPIC_API_KEY=your_anthropic_api_key
ZAPIER_WEBHOOK_URL=your_zapier_webhook_url
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── generate-report/    # AI report generation endpoint
│   │   └── submit-lead/        # Zapier webhook endpoint
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Home page
├── components/
│   ├── AIReport.tsx            # AI-generated report display
│   ├── CategoryBreakdown.tsx   # Score breakdown by category
│   ├── CTASection.tsx          # Call-to-action section
│   ├── GradeBadge.tsx          # Grade badge component
│   ├── LeadCaptureForm.tsx     # Lead capture form
│   ├── NavigationButtons.tsx   # Quiz navigation
│   ├── ProgressBar.tsx         # Quiz progress bar
│   ├── Quiz.tsx                # Main quiz component
│   ├── QuizOption.tsx          # Individual quiz option
│   ├── QuizQuestion.tsx        # Quiz question display
│   ├── ResultsPage.tsx         # Results page
│   └── ScoreGauge.tsx          # Score visualization gauge
├── data/
│   └── quizQuestions.ts        # Quiz questions data
├── lib/
│   └── scoring.ts              # Scoring logic
└── types/
    └── quiz.ts                 # TypeScript types
```

## Quiz Categories

1. **Website** - Keberadaan dan aktivitas website
2. **SEO** - Visibilitas di mesin pencari
3. **Social Media** - Presence dan aktivitas di social media
4. **Content Marketing** - Frekuensi dan strategi konten
5. **Paid Advertising** - Iklan berbayar (Google/Meta Ads)
6. **Email Marketing** - Database email dan automation
7. **Analytics** - Tracking dan analisis performa
8. **Customer Journey** - Funnel dan customer journey
9. **Team/Resource** - Resource untuk digital marketing
10. **Budget** - Alokasi budget digital marketing

## Grade Levels

| Score | Grade | Color |
|-------|-------|-------|
| 0-20 | Beginner | Red |
| 21-40 | Basic | Orange |
| 41-60 | Intermediate | Yellow |
| 61-80 | Advanced | Light Green |
| 81-100 | Expert | Green |

## License

MIT License

## Credits

Created by [Creativism](https://creativism.id)
