/**
 * Curated starter templates for the Document Creator.
 *
 * Each template carries a professionally-written prompt so a user can go from
 * "blank page" to a strong, specific brief in a single click. The prompt text
 * is intentionally detailed — it guides the generator toward a well-structured
 * document while leaving obvious placeholders (in [brackets]) for the user to
 * personalise before generating.
 */

export type TemplateCategory =
  | 'Business'
  | 'Career'
  | 'Academic'
  | 'Personal'
  | 'Creative';

export interface DocumentTemplate {
  id: string;
  title: string;
  description: string;
  category: TemplateCategory;
  /** lucide-react icon name */
  icon: string;
  /** Recommended page count for this document type. */
  pages: number;
  /** A rich, ready-to-edit prompt that pre-fills the topic field. */
  prompt: string;
}

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'Business',
  'Career',
  'Academic',
  'Personal',
  'Creative',
];

export const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  // ---- Business ----
  {
    id: 'project-proposal',
    title: 'Project Proposal',
    description: 'Pitch a project with objectives, scope, timeline and budget.',
    category: 'Business',
    icon: 'Presentation',
    pages: 4,
    prompt:
      'A professional project proposal for [project name]. Include an executive summary, the problem or opportunity being addressed, proposed solution and scope, key deliverables, a phased timeline with milestones, an estimated budget breakdown, and expected outcomes. Written for [target audience/decision makers] in a confident, persuasive tone.',
  },
  {
    id: 'business-plan',
    title: 'Business Plan',
    description: 'A structured plan covering market, model and financials.',
    category: 'Business',
    icon: 'Building2',
    pages: 6,
    prompt:
      'A comprehensive business plan for [company/idea name], a [describe the business]. Cover the executive summary, company overview and mission, market analysis and target customers, competitive landscape, products or services, marketing and sales strategy, operations plan, management team, and a high-level financial projection for the first three years.',
  },
  {
    id: 'invoice',
    title: 'Invoice',
    description: 'A clean, itemised invoice ready to send to a client.',
    category: 'Business',
    icon: 'Receipt',
    pages: 1,
    prompt:
      'A professional invoice from [your business name] to [client name]. Include invoice number and date, a payment due date, an itemised table of services or products with quantities, unit prices and line totals, subtotal, applicable tax, the grand total, and clear payment instructions and terms.',
  },
  {
    id: 'meeting-agenda',
    title: 'Meeting Agenda',
    description: 'A focused agenda that keeps a meeting on track.',
    category: 'Business',
    icon: 'ClipboardList',
    pages: 1,
    prompt:
      'A clear meeting agenda for a [meeting purpose] meeting on [date]. List the meeting objective, attendees, and a time-boxed list of discussion topics with owners, along with space for decisions, action items, and next steps.',
  },

  // ---- Career ----
  {
    id: 'cover-letter',
    title: 'Cover Letter',
    description: 'A tailored cover letter that lands interviews.',
    category: 'Career',
    icon: 'Mail',
    pages: 1,
    prompt:
      'A compelling cover letter for the position of [job title] at [company name]. Open with a strong hook, connect my background in [your field/experience] to the role, highlight two or three specific achievements with measurable impact, show genuine enthusiasm for the company, and close with a confident call to action.',
  },
  {
    id: 'resume-summary',
    title: 'Résumé / CV',
    description: 'A polished résumé structured for maximum impact.',
    category: 'Career',
    icon: 'Award',
    pages: 2,
    prompt:
      'A professional résumé for [your name], a [your role/title] with [X years] of experience in [industry]. Include a punchy professional summary, a skills section, reverse-chronological work experience with quantified achievements, education, and any certifications. Keep the tone crisp and results-oriented.',
  },
  {
    id: 'recommendation-letter',
    title: 'Recommendation Letter',
    description: 'A persuasive letter endorsing a colleague or student.',
    category: 'Career',
    icon: 'Handshake',
    pages: 1,
    prompt:
      'A warm and credible letter of recommendation for [candidate name], who I know as their [your relationship, e.g. manager/professor] for [duration]. Describe their key strengths with specific examples, their character and work ethic, and give a strong overall endorsement for [purpose, e.g. a job or graduate program].',
  },

  // ---- Academic ----
  {
    id: 'essay',
    title: 'Academic Essay',
    description: 'A well-argued essay with a clear thesis and evidence.',
    category: 'Academic',
    icon: 'GraduationCap',
    pages: 4,
    prompt:
      'A well-structured academic essay on [topic]. Present a clear thesis, an engaging introduction, several body paragraphs that each develop a distinct argument supported by evidence and examples, a consideration of counter-arguments, and a conclusion that synthesises the points. Maintain a formal, analytical tone.',
  },
  {
    id: 'research-summary',
    title: 'Research Summary',
    description: 'A concise literature-style overview of a topic.',
    category: 'Academic',
    icon: 'BookOpen',
    pages: 3,
    prompt:
      'A research summary on [topic/field]. Provide background and context, summarise the current state of knowledge and key findings, highlight major debates or gaps, and outline promising directions for future work. Written in a clear, informative academic register.',
  },
  {
    id: 'study-notes',
    title: 'Study Notes',
    description: 'Clean, scannable revision notes for a subject.',
    category: 'Academic',
    icon: 'NotebookPen',
    pages: 3,
    prompt:
      'Comprehensive study notes on [subject/topic]. Break the material into clear sections with headings, use concise bullet points for key concepts, include definitions of important terms, add worked examples where helpful, and finish with a short summary of the most important takeaways for revision.',
  },

  // ---- Personal ----
  {
    id: 'formal-letter',
    title: 'Formal Letter',
    description: 'A courteous, correctly-formatted formal letter.',
    category: 'Personal',
    icon: 'FileSignature',
    pages: 1,
    prompt:
      'A formal letter to [recipient] regarding [subject/reason]. Use a polite and professional tone, state the purpose clearly in the opening, provide the necessary details and any request or required action in the body, and close respectfully with an appropriate sign-off.',
  },
  {
    id: 'complaint-letter',
    title: 'Complaint Letter',
    description: 'Firm but professional — get issues resolved.',
    category: 'Personal',
    icon: 'Scale',
    pages: 1,
    prompt:
      'A firm yet professional complaint letter to [company/recipient] about [issue]. Clearly describe what went wrong with relevant dates and details, explain the impact, reference any prior contact, and state the specific resolution I am seeking along with a reasonable deadline for a response.',
  },
  {
    id: 'event-invitation',
    title: 'Event Invitation',
    description: 'A warm invitation with all the key details.',
    category: 'Personal',
    icon: 'Calendar',
    pages: 1,
    prompt:
      'A warm and inviting event invitation for [event name/type] hosted by [host]. Include the occasion, date and time, venue and address, dress code if relevant, RSVP details, and a friendly note that captures the spirit of the occasion.',
  },

  // ---- Creative ----
  {
    id: 'blog-post',
    title: 'Blog Post',
    description: 'An engaging, well-paced article for the web.',
    category: 'Creative',
    icon: 'Newspaper',
    pages: 2,
    prompt:
      'An engaging blog post about [topic] for [target audience]. Open with a hook that draws the reader in, use short scannable sections with subheadings, weave in concrete examples or a short story, keep the voice friendly and knowledgeable, and end with a memorable takeaway or call to action.',
  },
  {
    id: 'short-story',
    title: 'Short Story',
    description: 'A complete short story with arc and atmosphere.',
    category: 'Creative',
    icon: 'PenTool',
    pages: 3,
    prompt:
      'A complete short story in the [genre] genre about [premise/character]. Establish a vivid setting and a compelling protagonist, build tension through a clear arc, use evocative sensory detail and natural dialogue, and land a satisfying and resonant ending.',
  },
  {
    id: 'product-brief',
    title: 'Creative Brief',
    description: 'Align a team around a creative or product idea.',
    category: 'Creative',
    icon: 'Lightbulb',
    pages: 2,
    prompt:
      'A creative brief for [project/campaign name]. Cover the background and objective, the target audience and their motivations, the single key message, the desired tone and mood, mandatory elements and constraints, deliverables, and how success will be measured.',
  },
];
