'use client';

import { useState } from 'react';

type ReportType = 'weekly' | 'daily' | 'monthly';
type TemplateStyle = 'internet' | 'government' | 'foreign' | 'simple';
type Tone = 'humble' | 'confident' | 'neutral';

interface Option {
  value: string;
  label: string;
  emoji: string;
  desc?: string;
}

const REPORT_TYPES: Option[] = [
  { value: 'weekly', label: '周报', emoji: '📅' },
  { value: 'daily', label: '日报', emoji: '📝' },
  { value: 'monthly', label: '月报', emoji: '📊' }
];

const TEMPLATE_STYLES: Option[] = [
  { value: 'internet', label: '互联网风', emoji: '💻', desc: '对齐、抓手、闭环、复盘' },
  { value: 'government', label: '体制内风', emoji: '🏛️', desc: '正式公文、条理分明' },
  { value: 'foreign', label: '外企风', emoji: '🌍', desc: 'STAR 法则、中英混排' },
  { value: 'simple', label: '简洁风', emoji: '✨', desc: '精炼要点、快速浏览' }
];

const TONES: Option[] = [
  { value: 'humble', label: '谦虚', emoji: '🙏' },
  { value: 'confident', label: '自信', emoji: '💪' },
  { value: 'neutral', label: '中立', emoji: '😐' }
];

export default function Home() {
  const [reportType, setReportType] = useState<ReportType>('weekly');
  const [templateStyle, setTemplateStyle] = useState<TemplateStyle>('internet');
  const [tone, setTone] = useState<Tone>('confident');
  const [content, setContent] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!content.trim()) {
      setError('请输入工作内容');
      return;
    }

    setLoading(true);
    setError('');
    setResult('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content,
          reportType,
          templateStyle,
          tone
        })
      });

      const data = await response.json();

      if (!data.success) {
        setError(data.error || '生成失败，请重试');
        return;
      }

      setResult(data.report);

    } catch (err) {
      console.error(err);
      setError('网络错误，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    alert('已复制到剪贴板！');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-6 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <img src="/logo.svg" alt="Logo" className="w-16 h-16 rounded-2xl shadow-lg" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            周报生成器
          </h1>
          <p className="text-sm text-gray-600">
            打工人的 AI 神器，30 秒搞定周报
          </p>
        </div>

        {/* Options */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4 space-y-4">
          {/* 报告类型 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              报告类型
            </label>
            <div className="grid grid-cols-3 gap-2">
              {REPORT_TYPES.map((type) => (
                <button
                  key={type.value}
                  onClick={() => setReportType(type.value as ReportType)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all ${
                    reportType === type.value
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="text-lg">{type.emoji}</span>
                  <div>{type.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 模板风格 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              模板风格
            </label>
            <div className="grid grid-cols-2 gap-2">
              {TEMPLATE_STYLES.map((style) => (
                <button
                  key={style.value}
                  onClick={() => setTemplateStyle(style.value as TemplateStyle)}
                  className={`p-3 rounded-xl text-left transition-all ${
                    templateStyle === style.value
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{style.emoji}</span>
                    <span className="text-sm font-medium">{style.label}</span>
                  </div>
                  <div className={`text-xs ${templateStyle === style.value ? 'text-blue-100' : 'text-gray-500'}`}>
                    {style.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 语气 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              语气
            </label>
            <div className="grid grid-cols-3 gap-2">
              {TONES.map((t) => (
                <button
                  key={t.value}
                  onClick={() => setTone(t.value as Tone)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all ${
                    tone === t.value
                      ? 'bg-blue-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="text-lg">{t.emoji}</span>
                  <div>{t.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            你的工作内容
          </label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="比如：完成了用户模块开发，修了3个bug，参加了需求评审会..."
            className="w-full h-32 p-3 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder:text-gray-400"
          />
          <div className="text-xs text-gray-400 mt-2 text-right">
            {content.length} 字
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={loading || !content.trim()}
          className={`w-full py-4 rounded-xl font-medium text-white transition-all ${
            loading || !content.trim()
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 shadow-lg hover:shadow-xl'
          }`}
        >
          {loading ? '✨ 生成中...' : '✨ 生成报告'}
        </button>

        {/* Error */}
        {error && (
          <div className="mt-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm text-center">
            {error}
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="mt-4 bg-white rounded-2xl shadow-sm p-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-sm font-medium text-gray-700">
                生成结果
              </h3>
              <button
                onClick={handleCopy}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
              >
                📋 一键复制
              </button>
            </div>
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                {result}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 text-center text-xs text-gray-400">
          🔒 数据不存储，请放心使用
        </div>
      </div>
    </div>
  );
}
