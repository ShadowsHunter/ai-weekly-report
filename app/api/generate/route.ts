// API Route: /api/generate

import { NextRequest, NextResponse } from 'next/server';
import { generateReport } from '@/lib/deepseek';
import { track } from '@vercel/analytics/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { content, reportType = 'weekly', templateStyle = 'internet', tone = 'confident' } = body;

    // 参数验证
    if (!content || typeof content !== 'string') {
      return NextResponse.json({
        success: false,
        error: '请输入工作内容'
      }, { status: 400 });
    }

    // 验证参数类型
    const validReportTypes = ['weekly', 'daily', 'monthly'];
    const validStyles = ['internet', 'government', 'foreign', 'simple'];
    const validTones = ['humble', 'confident', 'neutral'];

    if (!validReportTypes.includes(reportType)) {
      return NextResponse.json({
        success: false,
        error: '无效的报告类型'
      }, { status: 400 });
    }

    if (!validStyles.includes(templateStyle)) {
      return NextResponse.json({
        success: false,
        error: '无效的模板风格'
      }, { status: 400 });
    }

    if (!validTones.includes(tone)) {
      return NextResponse.json({
        success: false,
        error: '无效的语气'
      }, { status: 400 });
    }

    // 调用生成函数
    const result = await generateReport({
      content,
      reportType,
      templateStyle,
      tone
    });

    // 记录生成事件（统计用）
    try {
      await track('report_generated', {
        reportType,
        templateStyle,
        tone,
        success: result.success
      });
    } catch {
      // 统计失败不影响主流程
    }

    if (!result.success) {
      return NextResponse.json({
        success: false,
        error: result.error || '生成失败，请重试'
      }, { status: 500 });
    }

    // 返回成功结果
    return NextResponse.json({
      success: true,
      report: result.report,
      wordCount: result.wordCount
    });

  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json({
      success: false,
      error: '服务器错误，请重试'
    }, { status: 500 });
  }
}
