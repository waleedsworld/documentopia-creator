// Curated starter templates for DocGen.
// Each template seeds the Document Creator with a ready-to-use prompt and a
// sensible page count, so users can go from idea to draft in one click.

export type TemplateCategory =
  | 'Business'
  | 'Academic'
  | 'Creative'
  | 'Personal'
  | 'Technical';

export interface DocTemplate {
  id: string;
  title: string;
  description: string;
  category: TemplateCategory;
  /** Emoji used as a lightweight, dependency-free icon. */
  emoji: string;
  /** The prompt that gets dropped into the Document Creator. */
  prompt: string;
  /** Suggested page count (matches the creator's 1-10 slider). */
  pages: number;
  /** Short, scannable tags for search + display. */
  tags: string[];
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Business',
  'Academic',
  'Creative',
  'Personal',
  'Technical',
];

export const TEMPLATES: DocTemplate[] = [
  {
    id: 'project-proposal',
    title: 'Project Proposal',
    description:
      'A persuasive proposal with executive summary, scope, timeline, and budget.',
    category: 'Business',
    emoji: '📊',
    prompt:
      'Write a professional project proposal for {your project}. Include an executive summary, objectives, scope of work, a phased timeline with milestones, a budget breakdown, and expected outcomes. Keep the tone confident and client-ready.',
    pages: 5,
    tags: ['proposal', 'business', 'planning'],
  },
  {
    id: 'business-plan',
    title: 'One-Page Business Plan',
    description:
      'A tight, investor-friendly overview of your idea, market, and model.',
    category: 'Business',
    emoji: '🚀',
    prompt:
      'Create a concise business plan for {your business idea}. Cover the problem, solution, target market, revenue model, go-to-market strategy, competitive advantage, and key milestones for the first year.',
    pages: 4,
    tags: ['startup', 'strategy', 'investor'],
  },
  {
    id: 'meeting-agenda',
    title: 'Meeting Agenda & Minutes',
    description:
      'A structured agenda template plus a minutes section to capture decisions.',
    category: 'Business',
    emoji: '🗓️',
    prompt:
      'Draft a professional meeting agenda for {meeting topic}, including objectives, discussion items with time allocations, action items, and a minutes section to record decisions and owners.',
    pages: 2,
    tags: ['meeting', 'agenda', 'productivity'],
  },
  {
    id: 'research-report',
    title: 'Research Report',
    description:
      'A structured report with abstract, methodology, findings, and citations.',
    category: 'Academic',
    emoji: '🔬',
    prompt:
      'Write a research report on {your topic}. Include an abstract, introduction, literature background, methodology, key findings with analysis, discussion, conclusion, and a references section.',
    pages: 8,
    tags: ['research', 'academic', 'analysis'],
  },
  {
    id: 'essay',
    title: 'Argumentative Essay',
    description:
      'A well-reasoned essay with a clear thesis, evidence, and conclusion.',
    category: 'Academic',
    emoji: '✍️',
    prompt:
      'Write an argumentative essay arguing that {your position}. Open with a strong thesis, present three supporting arguments with evidence, address a counterargument, and finish with a persuasive conclusion.',
    pages: 4,
    tags: ['essay', 'writing', 'argument'],
  },
  {
    id: 'study-guide',
    title: 'Study Guide',
    description:
      'A distilled study guide with key concepts, summaries, and review questions.',
    category: 'Academic',
    emoji: '📚',
    prompt:
      'Create a study guide for {subject or exam}. Summarize the key concepts, define important terms, provide worked examples, and end with a set of practice review questions and answers.',
    pages: 6,
    tags: ['study', 'learning', 'notes'],
  },
  {
    id: 'short-story',
    title: 'Short Story',
    description:
      'A complete short story with a hook, rising action, and a satisfying ending.',
    category: 'Creative',
    emoji: '📖',
    prompt:
      'Write a short story about {your premise}. Establish a vivid setting and characters, build tension through rising action, reach a turning point, and resolve with a memorable ending.',
    pages: 5,
    tags: ['fiction', 'story', 'creative'],
  },
  {
    id: 'blog-post',
    title: 'Blog Post',
    description:
      'An engaging, SEO-aware blog post with a hook, subheadings, and takeaways.',
    category: 'Creative',
    emoji: '💡',
    prompt:
      'Write an engaging blog post about {your topic}. Start with a compelling hook, organize the body with clear subheadings, weave in practical examples, and close with actionable takeaways and a call to action.',
    pages: 3,
    tags: ['blog', 'content', 'marketing'],
  },
  {
    id: 'speech',
    title: 'Speech / Toast',
    description:
      'A heartfelt, well-paced speech for a wedding, event, or celebration.',
    category: 'Creative',
    emoji: '🎤',
    prompt:
      'Write a warm, engaging speech for {occasion and audience}. Open with a hook, share a personal anecdote, build to a meaningful message, and end with a memorable toast or call to action.',
    pages: 2,
    tags: ['speech', 'event', 'spoken'],
  },
  {
    id: 'cover-letter',
    title: 'Cover Letter',
    description:
      'A tailored cover letter that connects your experience to the role.',
    category: 'Personal',
    emoji: '💼',
    prompt:
      'Write a professional cover letter for a {job title} role at {company}. Highlight relevant experience, connect my strengths to the job requirements, show genuine enthusiasm, and keep it concise and confident.',
    pages: 1,
    tags: ['career', 'job', 'application'],
  },
  {
    id: 'resume-summary',
    title: 'Resume & Bio',
    description:
      'A polished professional summary plus a short bio you can reuse anywhere.',
    category: 'Personal',
    emoji: '🧑‍💼',
    prompt:
      'Write a professional resume summary and a short third-person bio for someone who is a {your role} with experience in {your skills}. Make it confident, specific, and results-oriented.',
    pages: 2,
    tags: ['resume', 'bio', 'career'],
  },
  {
    id: 'letter',
    title: 'Formal Letter',
    description:
      'A courteous, properly formatted formal or complaint letter.',
    category: 'Personal',
    emoji: '✉️',
    prompt:
      'Write a formal letter to {recipient} regarding {subject}. Use a respectful and professional tone, clearly state the purpose, provide supporting details, and close with a specific requested action.',
    pages: 1,
    tags: ['letter', 'formal', 'correspondence'],
  },
  {
    id: 'technical-doc',
    title: 'Technical Documentation',
    description:
      'Clear docs with overview, setup steps, usage, and troubleshooting.',
    category: 'Technical',
    emoji: '🛠️',
    prompt:
      'Write technical documentation for {your tool or feature}. Include an overview, prerequisites, step-by-step setup instructions, usage examples, configuration options, and a troubleshooting section.',
    pages: 6,
    tags: ['docs', 'engineering', 'guide'],
  },
  {
    id: 'how-to-guide',
    title: 'How-To Guide',
    description:
      'A beginner-friendly, step-by-step walkthrough anyone can follow.',
    category: 'Technical',
    emoji: '🧭',
    prompt:
      'Write a clear, beginner-friendly how-to guide explaining how to {accomplish your task}. Break it into numbered steps, note common pitfalls, and include tips for getting the best results.',
    pages: 4,
    tags: ['tutorial', 'guide', 'howto'],
  },
  {
    id: 'product-spec',
    title: 'Product Requirements Doc',
    description:
      'A focused PRD with problem, goals, requirements, and success metrics.',
    category: 'Technical',
    emoji: '📐',
    prompt:
      'Write a product requirements document for {your feature or product}. Cover the problem statement, goals and non-goals, target users, functional requirements, user flows, and success metrics.',
    pages: 5,
    tags: ['product', 'spec', 'planning'],
  },
];
