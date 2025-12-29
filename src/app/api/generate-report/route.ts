import { NextRequest, NextResponse } from 'next/server';
import { AssessmentResult, AIReport } from '@/types/quiz';

export async function POST(request: NextRequest) {
  try {
    const { result, leadData }: { result: AssessmentResult; leadData: { name: string; company: string; industry: string } } = await request.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      // Return a fallback report if API key is not configured
      return NextResponse.json(generateFallbackReport(result));
    }

    const prompt = `Kamu adalah expert digital marketing consultant. Analisis hasil assessment digital marketing berikut dan berikan rekomendasi dalam bahasa Indonesia.

DATA ASSESSMENT:
- Nama: ${leadData.name}
- Perusahaan: ${leadData.company}
- Industri: ${leadData.industry}
- Total Score: ${result.totalScore}/100
- Grade: ${result.gradeInfo.label}
- Category Scores:
${result.categoryScores.map(c => `  - ${c.category}: ${c.score}/${c.maxScore} (${c.percentage}%)`).join('\n')}
- Strongest Areas: ${result.strongestAreas.join(', ') || 'None identified'}
- Weakest Areas: ${result.weakestAreas.join(', ') || 'None identified'}

Berikan response dalam format JSON dengan struktur berikut (HANYA JSON, tanpa markdown atau text lain):
{
  "summary": "Ringkasan singkat 2-3 kalimat tentang kondisi digital marketing bisnis",
  "strongestAreas": [
    {"area": "nama area", "insight": "insight tentang kekuatan di area ini"}
  ],
  "weakestAreas": [
    {"area": "nama area", "priority": "high/medium/low", "insight": "insight tentang kelemahan", "recommendation": "rekomendasi spesifik"}
  ],
  "recommendedServices": [
    {"service": "nama service", "description": "deskripsi singkat", "priority": 1}
  ],
  "actionPlan": {
    "days30": ["aksi 1", "aksi 2", "aksi 3"],
    "days60": ["aksi 1", "aksi 2", "aksi 3"],
    "days90": ["aksi 1", "aksi 2", "aksi 3"]
  }
}`;

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      console.error('Anthropic API error:', await response.text());
      return NextResponse.json(generateFallbackReport(result));
    }

    const data = await response.json();
    const content = data.content[0].text;

    // Parse the JSON from the response
    try {
      const report: AIReport = JSON.parse(content);
      return NextResponse.json(report);
    } catch {
      console.error('Failed to parse AI response as JSON');
      return NextResponse.json(generateFallbackReport(result));
    }
  } catch (error) {
    console.error('Error generating report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}

function generateFallbackReport(result: AssessmentResult): AIReport {
  const weakestWithPriority = result.weakestAreas.map((area, index) => ({
    area,
    priority: (index === 0 ? 'high' : index === 1 ? 'medium' : 'low') as 'high' | 'medium' | 'low',
    insight: getAreaInsight(area, false),
    recommendation: getAreaRecommendation(area),
  }));

  const strongestWithInsight = result.strongestAreas.map(area => ({
    area,
    insight: getAreaInsight(area, true),
  }));

  const recommendedServices = getRecommendedServices(result.weakestAreas);

  return {
    summary: `Berdasarkan assessment, bisnis Anda berada di level ${result.gradeInfo.label} dengan score ${result.totalScore}/100. ${result.gradeInfo.description}`,
    strongestAreas: strongestWithInsight,
    weakestAreas: weakestWithPriority,
    recommendedServices,
    actionPlan: generateActionPlan(result.weakestAreas, result.totalScore),
  };
}

function getAreaInsight(area: string, isStrength: boolean): string {
  const insights: Record<string, { strength: string; weakness: string }> = {
    'Website': {
      strength: 'Website Anda sudah menjadi aset digital yang kuat untuk bisnis.',
      weakness: 'Website adalah fondasi digital marketing yang perlu segera dibenahi.',
    },
    'SEO': {
      strength: 'Visibility di search engine sudah baik, terus optimasi untuk maintain posisi.',
      weakness: 'SEO perlu ditingkatkan agar bisnis lebih mudah ditemukan calon customer.',
    },
    'Social Media': {
      strength: 'Presence di social media sudah aktif dan konsisten.',
      weakness: 'Social media perlu lebih aktif untuk membangun engagement dengan audience.',
    },
    'Content Marketing': {
      strength: 'Content marketing sudah berjalan dengan baik untuk membangun authority.',
      weakness: 'Content marketing bisa menjadi senjata ampuh untuk menarik leads organik.',
    },
    'Paid Advertising': {
      strength: 'Paid ads sudah dikelola dengan baik dan memberikan ROI yang terukur.',
      weakness: 'Paid advertising bisa mempercepat pertumbuhan jika dikelola dengan benar.',
    },
    'Email Marketing': {
      strength: 'Email marketing sudah menjadi channel nurturing yang efektif.',
      weakness: 'Email marketing adalah channel dengan ROI tertinggi yang belum dioptimalkan.',
    },
    'Analytics': {
      strength: 'Data-driven decision making sudah menjadi bagian dari kultur bisnis.',
      weakness: 'Tanpa analytics yang proper, sulit mengukur efektivitas marketing efforts.',
    },
    'Customer Journey': {
      strength: 'Customer journey sudah terdefinisi dengan baik untuk conversion optimization.',
      weakness: 'Memahami customer journey akan membantu mengoptimalkan setiap touchpoint.',
    },
    'Team/Resource': {
      strength: 'Tim digital marketing sudah solid untuk eksekusi strategi.',
      weakness: 'Dedicated resource diperlukan untuk eksekusi strategi yang konsisten.',
    },
    'Budget': {
      strength: 'Budget allocation sudah mendukung growth digital marketing.',
      weakness: 'Investment di digital marketing perlu ditingkatkan untuk hasil maksimal.',
    },
  };

  return insights[area]?.[isStrength ? 'strength' : 'weakness'] ||
    (isStrength ? 'Area ini sudah berjalan dengan baik.' : 'Area ini perlu perhatian lebih.');
}

function getAreaRecommendation(area: string): string {
  const recommendations: Record<string, string> = {
    'Website': 'Prioritaskan pembuatan/perbaikan website dengan UX yang baik dan mobile-responsive.',
    'SEO': 'Mulai dengan keyword research dan optimasi on-page SEO untuk keyword utama bisnis.',
    'Social Media': 'Fokus pada 2-3 platform yang relevan dengan target audience dan buat content calendar.',
    'Content Marketing': 'Buat content plan bulanan dengan mix konten edukatif dan promosi.',
    'Paid Advertising': 'Mulai dengan budget kecil, test berbagai audience, dan scale yang winning.',
    'Email Marketing': 'Kumpulkan email melalui lead magnet dan set up automated welcome sequence.',
    'Analytics': 'Setup Google Analytics 4 dan buat dashboard untuk tracking KPI penting.',
    'Customer Journey': 'Mapping customer journey dari awareness sampai purchase dan identifikasi gaps.',
    'Team/Resource': 'Pertimbangkan dedicated staff atau partner dengan agency yang berpengalaman.',
    'Budget': 'Alokasikan minimal 10-15% revenue untuk digital marketing budget.',
  };

  return recommendations[area] || 'Lakukan assessment mendalam untuk area ini.';
}

function getRecommendedServices(weakestAreas: string[]): { service: string; description: string; priority: number }[] {
  const serviceMap: Record<string, { service: string; description: string }> = {
    'Website': { service: 'Website Development', description: 'Pembuatan website profesional yang conversion-focused' },
    'SEO': { service: 'SEO Optimization', description: 'Optimasi website untuk ranking di halaman pertama Google' },
    'Social Media': { service: 'Social Media Management', description: 'Pengelolaan dan growth social media secara profesional' },
    'Content Marketing': { service: 'Content Marketing', description: 'Strategi dan produksi konten yang menarik leads' },
    'Paid Advertising': { service: 'Paid Ads Management', description: 'Pengelolaan iklan Google & Meta dengan ROI tracking' },
    'Email Marketing': { service: 'Email Marketing Setup', description: 'Setup email automation dan campaign management' },
    'Analytics': { service: 'Analytics Setup', description: 'Implementasi tracking dan dashboard reporting' },
    'Customer Journey': { service: 'Funnel Optimization', description: 'Design dan optimasi marketing funnel' },
    'Team/Resource': { service: 'Digital Marketing Retainer', description: 'Tim dedicated untuk handle semua digital marketing' },
    'Budget': { service: 'Marketing Strategy Consulting', description: 'Konsultasi strategi dan budget allocation' },
  };

  return weakestAreas.slice(0, 4).map((area, index) => ({
    ...serviceMap[area] || { service: area, description: 'Konsultasi untuk area ini' },
    priority: index + 1,
  }));
}

function generateActionPlan(weakestAreas: string[], score: number): { days30: string[]; days60: string[]; days90: string[] } {
  const basePlan = {
    days30: [
      'Audit komprehensif digital presence saat ini',
      'Setup atau perbaiki Google Analytics & Search Console',
      'Identifikasi quick wins yang bisa dieksekusi segera',
    ],
    days60: [
      'Implementasi perbaikan untuk area prioritas tertinggi',
      'Mulai content calendar dan posting konsisten',
      'Setup basic marketing automation',
    ],
    days90: [
      'Evaluasi hasil dan adjust strategi',
      'Scale up channel yang memberikan hasil terbaik',
      'Dokumentasi SOP untuk konsistensi',
    ],
  };

  // Customize based on weakest areas
  if (weakestAreas.includes('Website')) {
    basePlan.days30[0] = 'Prioritas: Buat atau revamp website bisnis';
  }
  if (weakestAreas.includes('SEO')) {
    basePlan.days30.push('Mulai keyword research untuk bisnis');
  }
  if (weakestAreas.includes('Social Media')) {
    basePlan.days60[1] = 'Aktifkan 2-3 social media dengan content berkualitas';
  }
  if (score < 30) {
    basePlan.days30.unshift('Fokus pada fundamental: Website & Social Media presence');
  }

  return basePlan;
}
