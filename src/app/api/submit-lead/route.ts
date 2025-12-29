import { NextRequest, NextResponse } from 'next/server';
import { LeadData } from '@/types/quiz';

export async function POST(request: NextRequest) {
  try {
    const leadData: LeadData = await request.json();

    const webhookUrl = process.env.ZAPIER_WEBHOOK_URL;

    if (!webhookUrl) {
      console.log('Zapier webhook URL not configured, skipping webhook');
      return NextResponse.json({ success: true, message: 'Lead received (webhook not configured)' });
    }

    // Send to Zapier webhook
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...leadData,
        timestamp: new Date().toISOString(),
        source: 'DM Assessment',
      }),
    });

    if (!response.ok) {
      console.error('Zapier webhook error:', await response.text());
      // Still return success to user, but log the error
      return NextResponse.json({
        success: true,
        message: 'Lead received (webhook delivery issue)'
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Lead submitted successfully'
    });
  } catch (error) {
    console.error('Error submitting lead:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to submit lead' },
      { status: 500 }
    );
  }
}
