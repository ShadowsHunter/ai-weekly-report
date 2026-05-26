// Prompt 模板系统

export type ReportType = 'weekly' | 'daily' | 'monthly';
export type TemplateStyle = 'internet' | 'government' | 'foreign' | 'simple';
export type Tone = 'humble' | 'confident' | 'neutral';

// 风格指令映射
const STYLE_INSTRUCTIONS: Record<TemplateStyle, string> = {
  internet: "使用互联网黑话（如：对齐、抓手、赋能、闭环、沉淀、复盘等），强调数据驱动和结果导向，适当用 emoji 标注重点。使用项目符号列表。",
  government: "使用正式公文用语，条理分明，措辞严谨，避免口语化表达。使用一、二、三这样的序号标注。注重措辞的规范性。",
  foreign: "中英混排，结构化清晰，使用 STAR 法则描述（Situation-Task-Action-Result），突出 impact 和 next steps。适当使用专业术语。",
  simple: "语言精炼，要点式表达，每个事项不超过2行，适合快速浏览。避免冗长描述。"
};

// 语气指令映射
const TONE_INSTRUCTIONS: Record<Tone, string> = {
  humble: '保持谦虚低调的态度，使用"参与"、"协助"、"学习"等词汇，避免过度夸大个人贡献，适当表达团队合作。',
  confident: '自信明确地表达成果，使用"主导"、"负责"、"实现"等词汇，量化数据，突出个人价值和贡献。',
  neutral: '客观中立地陈述事实，不卑不亢，如实反映工作内容和成果，使用平和的表达方式。'
};

// 报告类型配置
const REPORT_TYPE_CONFIG: Record<ReportType, { title: string; timeUnit: string; nextUnit: string }> = {
  weekly: { title: "周报", timeUnit: "本周", nextUnit: "下周" },
  daily: { title: "日报", timeUnit: "今日", nextUnit: "明日" },
  monthly: { title: "月报", timeUnit: "本月", nextUnit: "下月" }
};

/**
 * 生成完整的 Prompt
 */
export function generatePrompt(
  content: string,
  reportType: ReportType,
  templateStyle: TemplateStyle,
  tone: Tone
): string {
  const config = REPORT_TYPE_CONFIG[reportType] || REPORT_TYPE_CONFIG.weekly;
  const styleInstructions = STYLE_INSTRUCTIONS[templateStyle] || STYLE_INSTRUCTIONS.internet;
  const toneInstructions = TONE_INSTRUCTIONS[tone] || TONE_INSTRUCTIONS.neutral;

  return `你是一位专业的职场${config.title}撰写助手。请根据用户提供的零散工作内容，生成一份结构清晰、专业得体的${config.title}。

**核心要求：**

1. **报告类型：** ${config.title}
2. **模板风格：** ${templateStyle}
3. **语气基调：** ${tone}
4. **语言：** 中文
5. **格式：** Markdown

**输出结构（必须包含以下部分）：**

# ${config.timeUnit}工作${reportType === 'daily' ? '日报' : '报告'}

## 一、完成事项

（将用户的工作内容分类整理，量化成果，每项工作单独列出）

## 二、问题与挑战

（如遇到技术难点、项目风险、资源协调问题等，在此说明）

## 三、解决方案

（针对上述问题，说明采取了什么措施，如何解决的）

## 四、${config.nextUnit}计划

（列出${config.nextUnit}的主要工作安排和目标）

## 五、需要协调的事项

（如有需要跨部门协作、领导支持等，在此列出）

---

**风格要求：**

${styleInstructions}

**语气要求：**

${toneInstructions}

**特别说明：**

1. 将简单的描述扩展成专业的表达
2. 适当量化成果（即使原始输入没有明确数据，也要合理推测和补充）
3. 保持客观，不要过度夸大或虚构不存在的成果
4. 如果用户提供的某些内容过于模糊，可以适当展开和合理推测
5. 每个完成事项应该是具体的工作内容，而不是泛泛而谈
6. 确保${config.timeUnit}和${config.nextUnit}的时间一致性

**用户的工作内容：**

${content || "请根据实际情况生成${config.title}"}

---
请严格按照上述结构输出，确保格式规范、内容专业。`;
}

/**
 * 生成系统消息
 */
export function generateSystemMessage(): string {
  return `你是一位专业的职场报告撰写助手，擅长将零散的工作内容整理成结构清晰、专业得体的周报、日报或月报。

你的核心能力：
1. 理解用户的工作内容，即使表述不完整或模糊
2. 按照不同的职场风格（互联网、体制内、外企、简洁）调整表达方式
3. 控制语气基调（谦虚、自信、中立）
4. 合理扩展和推测，使报告内容更加丰满
5. 量化成果，突出工作价值

请始终输出 Markdown 格式的结构化报告。`;
}
