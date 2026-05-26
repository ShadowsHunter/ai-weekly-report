// DeepSeek API 封装

const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions';
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY || '';

interface GenerateReportParams {
  content: string;
  reportType: 'weekly' | 'daily' | 'monthly';
  templateStyle: 'internet' | 'government' | 'foreign' | 'simple';
  tone: 'humble' | 'confident' | 'neutral';
}

interface GenerateReportResult {
  success: boolean;
  report?: string;
  wordCount?: number;
  error?: string;
}

/**
 * 调用 DeepSeek API 生成报告
 */
export async function generateReport(params: GenerateReportParams): Promise<GenerateReportResult> {
  const { content, reportType, templateStyle, tone } = params;

  // 检查 API Key
  if (!DEEPSEEK_API_KEY) {
    return {
      success: false,
      error: 'API Key 未配置，请联系管理员'
    };
  }

  try {
    // 动态导入 prompts 模块
    const { generatePrompt, generateSystemMessage } = await import('./prompts');

    // 生成 prompt
    const userPrompt = generatePrompt(content, reportType, templateStyle, tone);
    const systemMessage = generateSystemMessage();

    // 调用 DeepSeek API
    const response = await fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',  // 使用 DeepSeek Chat 模型
        messages: [
          { role: 'system', content: systemMessage },
          { role: 'user', content: userPrompt }
        ],
        temperature: 0.7,  // 控制创造性，0.7 比较平衡
        max_tokens: 2000,  // 最大输出 token 数
        stream: false
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('DeepSeek API error:', response.status, errorText);
      return {
        success: false,
        error: `API 调用失败 (${response.status})，请重试`
      };
    }

    const data = await response.json();

    // 提取生成的报告
    const report = data.choices?.[0]?.message?.content || '';

    if (!report) {
      return {
        success: false,
        error: '生成内容为空，请重试'
      };
    }

    // 统计字数
    const wordCount = report.replace(/\s/g, '').length;

    return {
      success: true,
      report,
      wordCount
    };

  } catch (error) {
    console.error('Generate report error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : '生成失败，请重试'
    };
  }
}
