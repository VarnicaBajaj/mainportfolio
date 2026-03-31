import AISalesImage from '../assets/images/ai_sales_training_1774983223524.png';
import WellaImage from '../assets/images/wella_ecommerce_1774983244425.png';
import FarmerBotImage from '../assets/images/farmer_whatsapp_bot_1774983264450.png';
import AdidasImageNew from '../assets/images/adidas_labelling_1774983282444.png';
import CerebryMathImage from '../assets/images/cerebry_math_1774983302695.png';
import ATSRecruitmentImage from '../assets/images/ats_recruitment_1774983376447.png';

// Fallback images for remaining/new projects due to quota limits
const SEEKHO_EDUCATION_IMG = 'https://images.unsplash.com/photo-1523240795612-9a1bba7e5fe7?w=600&fit=crop'; // Education/books
const SMART_SPENDING_IMG = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&fit=crop'; // Data analytics/dashboard
const HIRESENSE_IMG = 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&fit=crop'; // AI tech head
const ABC_CAPITAL_IMG = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&fit=crop'; // AI network nodes

export interface ProjectCategory {
  id: string;
  title: string;
  description: string;
  projects: ProjectType[];
}

export interface ProjectType {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  coverImage: string;
  images: string[];
  tags: string[];
  filterTags: string[];
  role: string;
  duration?: string;
  tools: string[];
  challenges: string;
  solutions: string;
  impact: string;
  link?: string;
  category: string;
  keyProductDecisions?: string[];
  projectDeliveryDetails?: Record<string, string>;
  projectManagementApproach?: string;
  keyProjectManagementDecisions?: string[];
}

const allProjects: ProjectType[] = [
  {
    id: 'hiresense',
    title: 'AI-Powered Hiring & Interview Automation Platform',
    shortDescription: 'Owned end-to-end product requirements for an enterprise AI hiring platform — covering JD versus Resume Analysis, AI Interview Engine, candidate consent flow, and recruiter dashboard. Drove prompt engineering to eliminate hallucination in resume analysis and established unit economics at $0.17 per AI interview.',
    description: 'This product is an enterprise-grade AI hiring and interview automation platform built for a leading HR technology company. The platform automates the most time-consuming parts of the hiring process — resume screening, interview question generation, interview delivery, and candidate evaluation — at a scale and consistency that human-only processes cannot match.\n\nI owned the product requirements, delivery coordination, and quality validation for the platform across two major capability streams: the JD versus Resume Analysis engine and the AI Interview Engine. Both required significant prompt engineering, deliberate product decision-making, and iterative refinement to reach production quality.\n\nThis was not a straightforward build. The core challenge was reliability — an AI hiring tool that hallucinates skills, generates irrelevant interview questions, or gives candidates no transparency into the process is not just useless, it is a liability. Every major product decision on the platform was made in service of building something recruiters could trust and candidates would not fear.',
    coverImage: HIRESENSE_IMG,
    images: [],
    tags: ['HR Technology', 'AI/ML', 'Generative AI', 'LLM', 'Prompt Engineering', 'Product Management', 'B2B SaaS', 'Interview Automation', 'Recruitment Tech'],
    filterTags: ['AI & Data Products', 'Enterprise & SaaS'],
    role: 'Product Manager',
    tools: ['Generative AI', 'LLM', 'Prompt Engineering', 'AI Interview Engine', 'Voice-Based Interview', 'Resume Analysis', 'Figma', 'Jira', 'Confluence', 'B2B SaaS', 'Competitive Analysis'],
    challenges: 'Product Challenge: Building an AI resume analysis engine reliable enough for real hiring decisions — where hallucinated skills or missed evidence damages recruiter trust permanently — and an interview engine that generates genuinely role-specific questions from the uploaded JD rather than generic questions that defeat the product\'s core value proposition.\n\nTechnical Challenge: Resolving hallucination in the JD versus Resume Analysis engine through iterative prompt engineering, fixing a critical routing bug in text-based interview mode where the engine was defaulting to generic questions instead of JD-derived ones, and merging two separate platform versions into a single unified codebase with consistent routing, feedback generation, and UI behaviour.\n\nDelivery Challenge: Managing iterative prompt engineering cycles alongside feature delivery, coordinating between AI engineering, product design, and QA teams while maintaining a clear product specification that evolved as prompt testing revealed new edge cases and reliability gaps.',
    solutions: 'Product Solutions: Defined the JD versus Resume Analysis output structure — skills present with evidence, skills claimed without evidence, skills absent from the resume, overall fit assessment, and hiring recommendation with reasoning. Each output category was specified to give recruiters actionable signal rather than a generic match score. Defined the AI Interview Engine requirements for both text-based and voice-based modes, specifying that questions must be dynamically generated from the uploaded JD for every session. Specified Practice Mode as a V1 feature — allowing candidates to upload any JD and practice unlimited attempts before committing to a real interview submission, after identifying that candidate preparation quality directly improved interview output quality. Defined the candidate consent flow — interview recording is not automatically submitted to the recruiter, the candidate reviews their performance and actively chooses whether to submit. Defined the two-attempt model for real interviews, balancing candidate thoroughness with enterprise workflow efficiency. Specified the Recruiter Dashboard — qualified versus not-qualified candidate separation, manual override capability, bulk resume upload for high-volume hiring, and downloadable post-interview reports covering content, delivery, and role fit.\n\nDelivery Solutions: Drove iterative prompt engineering cycles to eliminate hallucination in resume analysis, bringing AI output to a reliability standard suitable for real recruiter decision-making. Diagnosed and resolved the JD routing bug in text-based interview mode — identified root cause and defined fix requirements that restored role-specific question generation. Led competitive benchmarking against existing alternatives — establishing the platform\'s positioning as an enterprise automation tool clearly differentiated from marketplace-model alternatives. Established unit economics at approximately $0.17 per 20-minute AI interview, validating the cost structure for B2B SaaS pricing and enterprise contract negotiations. Managed platform consolidation — led requirements and coordination for merging two separate platform versions into a single unified product.',
    impact: 'Product Impact: Delivered a production-ready enterprise hiring automation platform commercially positioned for B2B SaaS clients. The JD versus Resume Analysis engine gave recruiters structured, evidence-based hiring recommendations before the interview even began. The Practice Mode and candidate consent flow built a trust-first candidate experience that differentiated the platform from opaque black-box AI hiring tools. The Recruiter Dashboard gave hiring teams full visibility and manual control over AI-evaluated results, keeping human judgment in the loop on all final hiring decisions.\n\nDelivery Impact: Resolved hallucination issues in resume analysis through structured prompt engineering cycles, bringing AI-generated recommendations to a reliability standard suitable for real recruiter use. Established unit economics of $0.17 per AI interview, validating commercial viability for enterprise contract pricing. Competitive benchmarking confirmed clear market positioning against competitors. Platform consolidation delivered a unified, stable product ready for enterprise client deployment.',
    category: 'hrtech',
    keyProductDecisions: [
      'Why candidate consent flow over automatic submission: Candidates who feel in control of their submission engage more honestly, producing better quality interview data for recruiters. This decision also differentiates the platform from black-box AI hiring tools that candidates find threatening and that enterprise HR buyers increasingly face pushback on.',
      'Why Practice Mode was a V1 requirement, not a V2 enhancement: Candidate preparation quality directly improved the quality of interview outputs. Treating Practice Mode as a future release would have degraded the core product experience from day one and reduced the signal quality of every interview the platform generated.',
      'Why JD-specific question generation over generic question banks: The product\'s entire value proposition depended on every interview being genuinely role-relevant. Generic questions would have made the AI interview indistinguishable from a templated phone screen — eliminating the reason for the product to exist.',
      'Why manual override was included in the Recruiter Dashboard: AI evaluation informs the hiring decision. The recruiter makes it. This boundary was defined deliberately to keep human judgment in the loop on all final hiring decisions, which matters both ethically and commercially for enterprise buyers evaluating AI hiring tools.'
    ],
    projectDeliveryDetails: {
      'Project Type': 'Enterprise AI SaaS Platform, B2B HR Technology',
      'Delivery Method': 'Agile with iterative prompt engineering cycles',
      'My Role': 'Product Manager',
      'Key Stakeholders': 'Product Leadership · AI Engineering Team · Recruiter Users · Candidate Users',
      'Outcome': 'Production-ready platform with validated unit economics and resolved hallucination issues'
    }
  },
  {
    id: 'ai-roleplay-training',
    title: 'AI Roleplay Sales Training Platform',
    shortDescription: 'Led product development for an AI-powered sales training platform featuring customized Indian avatars and regional accents, enabling realistic roleplay scenarios with instant feedback.',
    description: 'This was a greenfield 0→1 product, no existing framework, no benchmark, no prior version to iterate on. I owned everything: product vision, PRD, feature architecture, stakeholder alignment, vendor coordination, sprint planning, and delivery management from kickoff to production launch.\n\nThe platform is an AI-driven sales training tool that transforms how sales professionals build and refine their skills. It features lifelike Indian avatars with authentic regional accents, a deliberate product decision to maximise training realism and cultural relevance for the target market. Built on a dual portal architecture serving both administrators and end users, the platform delivers personalised roleplay training with three distinct scenario types and a comprehensive AI-powered feedback engine.\n\nAs the PM and delivery lead on this project, I made the core product decisions, managed the cross-functional delivery across 5 specialist teams, and owned the end-to-end project timeline from requirements through launch.',
    coverImage: AISalesImage,
    images: [],
    tags: ['AI/ML', 'EdTech', 'Sales Enablement', 'Voice Synthesis', 'Product Strategy', 'Avatar Technology', 'Training Platform'],
    filterTags: ['AI & Data Products', '0→1 Product Launches', 'Growth & Scaling'],
    role: 'Product Manager & Delivery Lead (0→1)',
    tools: ['AI Voice Synthesis', 'Avatar Technology', 'Natural Language Processing', 'Figma', 'Jira', 'Analytics Tools', 'Cloud Infrastructure', 'User Testing Tools'],
    challenges: 'Product Challenge: Designing realistic AI-powered roleplay scenarios that accurately simulate real-world sales interactions while providing feedback specific enough to drive behavioural change, not just generic scores.\n\nTechnical Challenge: Developing natural-sounding Indian accent voice synthesis with appropriate emotional range, creating culturally contextualised avatar expressions, and ensuring all three roleplay templates had distinct and meaningful feedback mechanisms.\n\nDelivery Challenge: Coordinating 5 specialist workstreams simultaneously, AI engineering, voice synthesis, avatar technology, UX design, and QA, each with different dependencies, timelines, and technical constraints. Managing this without a single workstream blocking another required detailed dependency mapping and proactive risk management throughout delivery.',
    solutions: 'Product Solutions: Defined comprehensive product requirements covering three distinct roleplay templates, AI as Coach (mentorship and guidance), AI as Salesperson (customer perspective training), and AI as Customer (live sales practice). Each template required separate PRD documentation with unique conversation flows, feedback logic, and success metrics. Implemented a flexible topic-based scenario management system enabling training managers to configure custom content without engineering support. Designed the dual portal architecture with a clear separation of concerns, admin portal for configuration and analytics, user portal for focused training, reducing cognitive load for both user types.\n\nDelivery Solutions: Built a detailed dependency map across all 5 workstreams at project kickoff, identifying the critical path and potential blockers before they could impact timelines. Ran weekly cross-team sync meetings with a structured agenda and decision log. Maintained a live RAID log tracking 12 active risks throughout delivery, with escalation protocols agreed with stakeholders upfront. Delivered the project on time despite mid-project scope additions by running a formal change request process that maintained delivery commitments while accommodating business needs.',
    impact: 'Product Impact: Delivered a production-ready AI training platform enabling sales teams to practice unlimited scenarios on-demand, eliminating dependency on expensive, logistically complex live training sessions. The dual-portal architecture gave training managers full autonomy to configure custom roleplay scenarios without engineering involvement, reducing content update cycles from weeks to days. The culturally contextualised Indian avatar system made the platform meaningfully more credible and effective for the target market compared to generic Western training tools.\n\nDelivery Impact: Delivered a 0→1 product on schedule, coordinating across 5 specialist workstreams with zero missed delivery milestones. The structured delivery framework, dependency mapping, RAID log management, change request process, and weekly stakeholder reporting, ensured business stakeholders had full visibility throughout and no surprises at launch.',
    category: 'edtech',
    keyProductDecisions: [
      'Why 3 roleplay templates instead of 1 generic template: Stakeholder interviews revealed three fundamentally different training use cases with different feedback requirements. A single generic template would have served none of them well. The decision added scope but created a product that was genuinely useful rather than superficially functional.',
      'Why Indian accent voice synthesis was a V1 requirement, not V2: Early user testing showed sales reps found Western-accent AI noticeably less credible in practice scenarios, reducing their engagement with the training. Accent authenticity was a core product requirement, not a nice-to-have enhancement.',
      'Why separate admin and user portals instead of a unified interface: User research showed training managers and end users had completely different mental models, success metrics, and task flows. A unified interface would have created friction for both. Separation allowed each portal to be optimised independently.',
      'Why multilingual support was deprioritised to V2: Scope analysis showed Hindi and English covered the target user base adequately for V1. Adding multilingual support in V1 would have delayed launch by 6 weeks for a feature that served a small percentage of initial users.'
    ],
    projectDeliveryDetails: {
      'Project Type': '0→1 Greenfield Product',
      'Delivery Method': 'Agile Scrum',
      'Workstreams': '5 (AI Engineering, Voice Synthesis, Avatar Tech, UX Design, QA)',
      'My Role': 'Product Manager + Delivery Lead',
      'Key Stakeholders': 'Business Leadership, AI Engineering Lead, Sales Training Head',
      'Outcome': 'Delivered on time to production'
    }
  },
  {
    id: 'abc-capital',
    title: 'Enterprise Multi-Agent Orchestration Bot',
    shortDescription: 'Defined product requirements and led delivery for a flagship multi-agent AI system serving 40,000+ users with 6,000+ daily interactions across 9 Lines of Business — achieving 25% accuracy improvement, 40% latency reduction, and 25% engagement improvement through iterative delivery cycles.',
    description: 'This was the most architecturally complex AI product I have owned. A flagship multi-agent agentic system built for a premier financial institution, designed to handle 6,000+ daily interactions across 40,000+ users spanning 9 distinct Lines of Business — including life insurance, health insurance, home loans, mutual funds, stocks and securities, fixed deposits, digital gold, motor insurance, and general document queries.\n\nThe core challenge was not building an AI chatbot. It was building an intelligent orchestration system that could understand what a user was asking, determine which financial product domain it belonged to, route it to the right specialist agent, and respond accurately — all within a single seamless conversation, across two channels simultaneously, at enterprise scale.\n\nI owned the product requirements, delivery coordination, prompt refinement cycles, and quality validation across the entire system — from the Master Orchestrator architecture down to the individual specialist sub-agent specifications and the multi-channel deployment across WhatsApp and web.',
    coverImage: ABC_CAPITAL_IMG,
    images: [],
    tags: ['AI/ML', 'Multi-Agent Systems', 'LLM', 'RAG', 'Neo4j', 'WhatsApp Bot', 'Financial Services', 'Conversational AI', 'Agentic Architecture', 'Product Management'],
    filterTags: ['AI & Data Products', 'Enterprise & SaaS'],
    role: 'Product Manager',
    tools: ['LLM', 'LightRAG', 'Neo4j Knowledge Graph', 'Multi-Agent Architecture', 'Master Orchestrator Design', 'WhatsApp Business API', 'Prompt Engineering', 'Agentic Systems', 'Jira', 'Confluence', 'Figma'],
    challenges: 'Product Challenge: Defining the Master Orchestrator architecture precisely enough that the system could correctly classify user intent and route to the right specialist agent across 9 distinct financial product domains — where a single query like "What are the NRI plans available?" could plausibly belong to life insurance, health insurance, mutual funds, or home loans depending on context. Getting this right at 6,000+ daily interactions with zero tolerance for misrouting was the central product problem.\n\nTechnical Challenge: Configuring 9 independent specialist sub-agents each with their own knowledge base, prompt architecture, and response logic — while preserving full conversation context across agent handoffs so users switching topics mid-conversation did not lose continuity. Early builds had measurable gaps in both response accuracy and system latency that required structured comparison testing and iterative prompt refinement across all 9 agents to resolve.\n\nDelivery Challenge: Managing iterative prompt refinement cycles across 9 specialist agents simultaneously, coordinating between AI engineering, domain experts, and business stakeholders across multiple financial product lines, while maintaining delivery momentum and tracking the critical path across a highly interdependent system architecture.',
    solutions: 'Product Solutions: Defined the Master Orchestrator Agent as the single intelligent entry point — specifying query understanding, intent classification, agent selection logic, and fallback handling for ambiguous queries. Specified 9 Specialist Sub-Agent requirements covering various financial product lines including life insurance, health insurance, home loans, mutual funds, stocks and securities, fixed deposits and digital gold, motor insurance, and a general document query agent — each with its own knowledge base and response architecture. Chose LightRAG with Neo4j knowledge graph integration over standard RAG after evaluating flat vector retrieval and identifying it was insufficient for the relational complexity of cross-product financial data. Defined context-aware switching requirements specifying exactly how conversation state should be preserved across agent handoffs, ensuring interactions felt natural and continuous. Specified multi-channel deployment across WhatsApp and web simultaneously — the WhatsApp channel decision was deliberate, meeting the target audience on a platform they already used daily for financial business communication with zero onboarding friction.\n\nDelivery Solutions: Led iterative prompt refinement across all 9 specialist agents, identifying and resolving specific routing failures through structured comparison testing between article-based and agent-based responses. Diagnosed and resolved NRI plan queries misrouting to home loans instead of insurance agents — identified the classification gap, defined the prompt fix, and validated the resolution. Defined performance benchmarks and validated 25% improvement in response accuracy, 40% reduction in system latency, and 25% improvement in user engagement across iterative delivery cycles. Extended the architecture to additional enterprise clients, adapting sub-agent configuration and knowledge bases for each client\'s specific financial product domain.',
    impact: 'Product Impact: Deployed at enterprise scale serving 40,000+ users with 6,000+ daily interactions across 9 Lines of Business. The Master Orchestrator and specialist sub-agent architecture enabled accurate, contextually relevant responses across all 9 financial product domains within a single seamless conversation experience. Multi-channel delivery across WhatsApp and web met users on platforms they already used, eliminating onboarding friction entirely.\n\nDelivery Impact: Achieved 25% improvement in response accuracy, 40% reduction in system latency, and 25% improvement in user engagement through structured iterative delivery and prompt refinement cycles. Architecture successfully extended to four additional enterprise financial clients, validating the scalability and adaptability of the multi-agent framework beyond the initial deployment.',
    category: 'fintech',
    keyProductDecisions: [
      'Why Master Orchestrator model over a single monolithic agent: Enabling each of the 9 business line domains to be managed, updated, and improved independently without affecting the rest of the system. A monolithic agent would have made domain-specific improvements impossible without risking the entire system — unacceptable at enterprise scale with 40,000+ users.',
      'Why Neo4j knowledge graph over standard flat RAG: Flat vector retrieval could not handle the relational complexity of cross-product financial data accurately. The knowledge graph approach was chosen after structured evaluation showed it meaningfully outperformed vector-only retrieval for the specific query types — multi-part financial questions requiring traversal across related product data — that this system needed to handle every day.',
      'Why WhatsApp as primary channel over a native app: Met the target audience on a platform they already used daily for financial business communication, eliminating onboarding friction and dramatically increasing adoption likelihood compared to requiring users to download and learn a new application.',
      'Why context preservation was defined as a hard requirement from day one: A financial services AI that loses conversation context mid-interaction immediately undermines user trust in the system\'s competence. Deferring this to a later iteration would have shipped a product that felt broken for any user with a multi-turn query — which in financial services is almost every user.'
    ],
    projectDeliveryDetails: {
      'Project Type': 'Enterprise Multi-Agent AI System, Financial Services',
      'Delivery Method': 'Agile with structured prompt refinement cycles',
      'Scale': '40,000+ users · 6,000+ daily interactions · 9 Lines of Business',
      'My Role': 'Product Manager',
      'Key Stakeholders': 'Enterprise Business Leadership · AI Engineering Team · Financial Product Domain Experts',
      'Outcome': 'Live at enterprise scale · 25% accuracy improvement · 40% latency reduction · 25% engagement improvement'
    }
  },
  {
    id: 'wella-ecommerce-platform',
    title: 'Powering Personalized Campaigns for Wella with Talon.One',
    shortDescription: 'Leading the product and delivery ownership for Wella Professionals\' digital transformation, integrating Talon.One to automate personalized promotions, campaigns, and loyalty programs.',
    description: 'Currently leading the product and delivery ownership for Wella Professionals\' digital transformation, a live, active enterprise engagement. I am the primary interface between Wella\'s business and marketing teams and the engineering delivery team, owning functional and technical requirements for a full-scale Talon.One integration into their e-commerce platform.\n\nThe product goal: move Wella from manual, one-size-fits-all promotional campaigns to automated, behaviour-triggered personalisation at scale, enabling their marketing team to configure and launch targeted promotions, loyalty programmes, and campaigns without engineering involvement.\n\nThe project goal: deliver this complex multi-system integration on schedule, managing dependencies between Wella\'s existing e-commerce infrastructure, the Talon.One platform APIs, and the engineering delivery team.',
    coverImage: WellaImage,
    images: [],
    tags: ['E-commerce', 'Digital Transformation', 'Marketing Automation', 'API Integration', 'Personalization', 'Campaign Management'],
    filterTags: ['Enterprise & SaaS', 'Growth & Scaling'],
    role: 'Product Manager & Delivery Coordinator',
    tools: ['Talon.One', 'Jira', 'Confluence', 'Postman', 'MS Excel'],
    challenges: 'The main challenge is aligning Talon.One\'s flexible campaign engine with Wella\'s business use cases while maintaining simplicity for end users. The system needs to support global campaign structures, segment-based targeting, and real-time personalization without disrupting existing workflows.',
    solutions: 'Defined and documented detailed campaign flows and use cases across various promotional types. Coordinated with engineering and business teams to validate functional requirements and created sample campaigns for scenarios like first-time user offers, loyalty rewards, and seasonal events. Utilized Postman to test Talon.One APIs.',
    impact: 'The project is currently in development and not yet live. However, foundational setup is complete, and the solution is expected to streamline campaign execution, reduce manual effort, and enable smarter, personalized promotions once launched.',
    category: 'ecommerce',
    keyProductDecisions: [
      'Chose Talon.One as the promotion engine over building custom logic in-house, the pre-built rule engine significantly reduced engineering effort while providing enterprise-grade flexibility that a custom build could not have matched on the project timeline.',
      'Prioritised loyalty programme integration as a Phase 2 deliverable after business conversations confirmed that repeat purchase behaviour was the primary KPI, not first-time conversion. This kept V1 focused and deliverable.',
      'Defined API-first integration requirements from day one to ensure the solution remains platform-agnostic, protecting Wella\'s investment against future e-commerce platform migrations.'
    ],
    projectDeliveryDetails: {
      'Project Type': 'Active Enterprise Engagement (Ongoing)',
      'Delivery Method': 'Agile with structured stakeholder reporting',
      'My Role': 'Product Manager + Delivery Coordinator',
      'Key Stakeholders': 'Wella Business Team, Marketing Lead, Engineering Team, Talon.One Vendor',
      'Outcome': 'Active, in delivery'
    }
  },
  {
    id: 'whatsapp-farmer-bot',
    title: 'WhatsApp Bot for Farmers - AgriTech Solution',
    shortDescription: 'Built an AI-powered WhatsApp bot enabling farmers to detect crop diseases and pests through image recognition, while providing treatment recommendations, weather forecasts, and agronomy guidance.',
    description: 'This project combined two rare challenges simultaneously: defining the product requirements for a multi-modal AI system (image recognition + NLP + weather API integration) AND making it work for users with limited digital literacy on basic smartphones in low-connectivity rural environments. I owned the product requirements end-to-end, from conversational flow design to AI model evaluation criteria to multilingual content architecture.\n\nDeveloped a WhatsApp-based conversational AI platform designed to empower farmers with instant access to agricultural expertise. The bot leverages computer vision and AI to analyze crop images uploaded by farmers, identifying diseases and pest infestations in real-time. Beyond diagnostics, it provides comprehensive agricultural support including treatment protocols, weather forecasting, agronomy guidance, and a general Q&A system for farming-related queries.',
    coverImage: FarmerBotImage,
    images: [],
    tags: ['AgriTech', 'AI/ML', 'WhatsApp Bot', 'Computer Vision', 'Product Management', 'Social Impact'],
    filterTags: ['AI & Data Products', '0→1 Product Launches'],
    role: 'Product Manager',
    tools: ['WhatsApp Business API', 'Python', 'TensorFlow', 'Computer Vision APIs', 'Natural Language Processing', 'Cloud Infrastructure', 'Figma', 'Jira'],
    challenges: 'Creating a simple, accessible solution for farmers with varying levels of digital literacy while ensuring accurate disease detection across diverse crop types and regional variations. The challenge also included designing an intuitive conversational flow that works seamlessly within WhatsApp constraints and handles poor network connectivity in rural areas.',
    solutions: 'Authored the complete product requirements document covering 7 distinct conversation flows, image processing trigger logic, multilingual response architecture, offline fallback behaviour for low-connectivity rural environments, and escalation paths to human agronomists for edge cases where the AI confidence score fell below the defined threshold.\n\nDesigned an image-first conversation flow (upload photo → receive diagnosis) rather than text-first, a deliberate product decision to minimise steps-to-value for users with limited digital literacy. Defined AI model evaluation criteria from a product perspective: accuracy thresholds, confidence score display logic, and failure state handling that maintained user trust even when the model was uncertain.\n\nBuilt a comprehensive knowledge base covering treatment recommendations, weather data integration, and agronomy best practices. Implemented multilingual support from V1, identified as a primary adoption barrier that could not be deferred.',
    impact: 'Democratised access to expert agricultural knowledge for small-scale farmers in remote areas, replacing expensive, geographically inaccessible agronomist consultations with instant, accurate AI-powered diagnosis available 24/7 via a platform farmers already use daily.\n\nThe WhatsApp delivery channel was a deliberate product decision: zero app installation required, works on entry-level smartphones, functions in low-bandwidth conditions, dramatically lowering the adoption barrier compared to native app alternatives. Early disease detection enabled by the computer vision system gives farmers the lead time needed to apply treatment before crop losses become economically irreversible.',
    category: 'agritech',
    keyProductDecisions: [
      'Chose WhatsApp over a native app after user research revealed high smartphone penetration but very low app download and retention rates in the target demographic, WhatsApp already had near-100% adoption.',
      'Designed image-first flow (upload photo → diagnosis) rather than text-first, reducing steps to core value for users with limited digital literacy and higher comfort with photos than typed text.',
      'Prioritised AI accuracy with confidence-level display over response speed in V1, user testing showed farmers trusted the system significantly more when it communicated uncertainty levels honestly rather than always returning definitive-sounding answers.',
      'Made multilingual support a V1 requirement, not V2, language was identified as a primary adoption barrier that would have prevented the product from working in its core markets if deferred.'
    ],
    projectDeliveryDetails: {
      'Project Type': '0→1 AI Product for Agricultural Enterprise Client',
      'Delivery Method': 'Agile',
      'My Role': 'Product Manager',
      'Key Stakeholders': 'Agricultural Client, AI/ML Engineering Team, Domain Experts',
      'Outcome': 'Deployed to production'
    }
  },
  {
    id: 'adidas-labelling',
    title: 'Adidas International Labelling App',
    shortDescription: 'Owned product requirements definition, delivery coordination, and ongoing management of Adidas\' compliance-critical labelling system across 12+ international markets.',
    description: 'Owned the product requirements definition, delivery coordination, and ongoing management of Adidas\' International Labelling Application, a compliance-critical system ensuring every product meets regulatory labelling laws across 12+ international markets.\n\nMy primary product contribution: translating complex, country-specific labelling regulations into structured, buildable feature specifications, working across compliance, legal, and QA stakeholders who each had different regulatory expertise and different technical literacy. My primary delivery contribution: managing cross-team coordination across a global organisation with tight production timelines and zero tolerance for compliance gaps.\n\nWhile I contributed to backend development using Java and SpringBoot, the product and delivery work, requirements definition, stakeholder alignment, backlog management, and Agile adoption, was the core of this engagement.',
    coverImage: AdidasImageNew,
    images: [],
    tags: ['Java', 'SpringBoot', 'Agile Product Development', 'Technical & Business Requirements Analysis', 'Feature Prioritization & Roadmapping'],
    filterTags: ['Enterprise & SaaS', 'Growth & Scaling'],
    role: 'Technical Product Lead & Delivery Coordinator',
    tools: ['Java', 'SpringBoot', 'AWS', 'Jenkins', 'SQL', 'Git', 'Microservices', 'Hibernate', 'JIRA', 'Confluence', 'Agile Scrum'],
    challenges: 'The toughest part was navigating the maze of ever-changing, country-specific labelling regulations while keeping the application fast and reliable. On top of that, I had to ensure updates rolled out smoothly without disrupting the tight production timelines Adidas operates on.',
    solutions: 'Product Work: Ran structured requirements discovery sessions with legal, compliance, and QA stakeholders across multiple markets, translating regulatory complexity into clear, prioritised feature specifications that engineering teams could build without ambiguity. Maintained and prioritised the product backlog based on compliance urgency, user feedback, and business impact. Designed a configurable rules engine approach over hardcoded market-specific logic, enabling the compliance team to update regulations without engineering involvement.\n\nDelivery Work: Introduced sprint ceremonies, Definition of Done criteria, and a predictable release cadence that protected Adidas\' production timelines while allowing compliance updates to ship reliably. Built the backend integration using Java and SpringBoot on AWS. Owned the project RAID log, escalated risks proactively to stakeholders, and maintained executive reporting throughout the delivery lifecycle.',
    impact: 'Drove Agile adoption across the cross-functional team, introducing structured ceremonies, RAID log management, and a predictable release cadence that increased team efficiency by 40% and accelerated release cycles. Enabled Adidas to maintain regulatory compliance across 12+ international markets with zero compliance-related production incidents during my tenure. Owned stakeholder reporting to business and compliance leadership throughout, maintaining full visibility and trust across a global, multi-team delivery.',
    category: 'ecommerce',
    keyProductDecisions: [
      'Chose a configurable rules engine over hardcoded country-specific logic, enabling the compliance team to self-serve regulatory updates without engineering tickets, reducing update cycle time from weeks to days.',
      'Defined a phased release strategy rather than big-bang deployments, protecting Adidas\' tight production timelines while still shipping compliance updates on schedule across all 12+ markets.',
      'Advocated for QA automation investment after two consecutive releases were delayed by manual testing bottlenecks, making the business case that upfront automation cost would be recovered within 3 sprint cycles.'
    ],
    projectDeliveryDetails: {
      'Project Type': 'Enterprise Product Maintenance & Development (Global)',
      'Delivery Method': 'Agile Scrum',
      'Markets Covered': '12+',
      'My Role': 'Technical Product Lead & Delivery Coordinator',
      'Key Stakeholders': 'Compliance Team, Legal, QA, Engineering, Business Leads',
      'Outcome': '100% compliance across all markets, zero missed regulatory deadlines'
    }
  },
  {
    id: 'educational-platform',
    title: 'Personalized Education Solutions (Seekho 360)',
    shortDescription: 'Operated in dual Product + Project Manager capacity for 3 flagship educational products, building both product foundation and delivery infrastructure from scratch in high-ambiguity environment.',
    description: 'This engagement required operating in a dual Product + Project Manager capacity simultaneously. On the product side: no vision was documented, no user journeys existed, no MVP scope had been agreed. On the project side: no delivery framework existed, teams were working independently with no central coordination, and a development team was waiting, unblocked, on clear direction. I had to build both the product foundation and the project infrastructure from scratch, in parallel, in a high-ambiguity environment.\n\nAt Seekho 360, I was brought in during a high-stakes phase where the vision was big, but execution hadn\'t taken off yet. The team aimed to launch three flagship products—Unishala, PowerSchoolz, and the Seekho 360 aggregator app. Each product had a clear audience and strong potential. My role was to take these early-stage ideas and turn them into actionable, structured, and scalable project blueprints.',
    coverImage: SEEKHO_EDUCATION_IMG,
    images: [],
    tags: ['Project Management', 'Product Strategy', 'MVP Definition', 'EdTech', 'Execution Planning', 'Cross-functional Alignment'],
    filterTags: ['0→1 Product Launches', 'Growth & Scaling'],
    role: 'Product & Project Manager (0→1, Pre-Launch)',
    tools: ['Slack', 'Google Docs', 'Google Sheets', 'Asana', 'Figma', 'Microsoft Excel', 'Notion', 'Canva'],
    challenges: 'The biggest challenge was navigating complete ambiguity. Nothing existed in concrete form, no timelines, no prioritization, and minimal product documentation. With multiple teams moving independently and a lack of centralized visibility, the risk of misalignment and rework was high. On top of that, each product had its own unique vision, making it critical to balance ambition with practical timelines and MVP goals.',
    solutions: 'To bring order to the chaos, I began by establishing clarity across all moving parts. I worked closely with content teams, developers, and founders to define product goals and lock down MVP requirements. I built wireframe references and user journeys in Figma and helped the design team visualize key flows. I created living documentation and single sources of truth in Notion and Google Docs, ensuring everyone—from founders to interns—was on the same page. Weekly sync-ups replaced scattered updates, and I drove structured sprint planning sessions to keep delivery on track. Slowly, we moved from \'ideas in the air\' to detailed, trackable product pipelines.',
    impact: 'Delivered a complete pre-launch execution framework for 3 flagship products, transforming high-level founder vision into engineering-ready documentation:\n\nProduct Deliverables: Structured product roadmaps with phased milestones, annotated Figma wireframes covering all core user flows, prioritised backlogs with 60+ user stories mapped to acceptance criteria, and product vision documents for all three products.\n\nProject Deliverables: Single source of truth documentation in Notion accessible to all teams, weekly sprint cadence with standardised ceremonies, cross-team dependency tracking, and a stakeholder communication framework that reduced misalignment from a weekly recurring issue to a managed exception.\n\nThe team moved from scattered ideation with no shared direction to active, structured sprint execution within 6 weeks. The complete documentation package was production-ready for engineering handoff, requiring no further requirements clarification before development could begin.',
    category: 'edtech',
    keyProductDecisions: [
      'Established documentation-first culture before writing a single line of code, diagnosing that misalignment and undefined scope was the primary blocker, not execution speed.',
      'Ran separate discovery sessions with founders, developers, and content teams before consolidating requirements, surfacing 12 conflicting assumptions that would have caused significant rework had they reached development.',
      'Defined MVP scope by removing 40% of originally planned features, maintaining ambitious vision while making the roadmap actually executable within the team\'s capacity and timeline.'
    ],
    projectDeliveryDetails: {
      'Project Type': '0→1 Pre-Launch (3 concurrent products)',
      'Delivery Method': 'Agile (implemented from scratch)',
      'Products': 'Unishala, PowerSchoolz, Seekho 360 Aggregator App',
      'My Role': 'Product & Project Manager',
      'Key Stakeholders': 'Founders, Content Teams, Development Team',
      'Outcome': 'Complete pre-launch framework delivered, team moved to sprint execution'
    }
  },
  {
    id: 'ai-learning',
    title: 'AI-Based Math Learning Platform (Cerebry)',
    shortDescription: 'Led project delivery for an AI-powered adaptive math platform, redesigning the delivery framework and achieving 30% sprint reduction and 25% content output increase.',
    description: 'At Cerebry, I was the central project delivery owner for an AI-powered adaptive math learning platform serving learners across multiple geographies. My role was fundamentally a project management challenge: a fast-moving startup environment with content teams and AI engineers working in parallel but not in sync, no established delivery processes, and critical dependencies between academic content creation and the AI engine that were chronically breaking delivery timelines.\n\nI diagnosed the root cause, process and visibility gaps, not capability gaps, and redesigned the delivery infrastructure from scratch. This is the project where I learned that the difference between a team that ships and a team that doesn\'t is almost never technical skill. It is almost always process, visibility, and ownership clarity.',
    coverImage: CerebryMathImage,
    images: [],
    tags: ['EdTech', 'AI in Education', 'Personalized Learning', 'Agile Project Management', 'Product Operations', 'Cross-Team Collaboration'],
    filterTags: ['AI & Data Products', 'Growth & Scaling'],
    role: 'Associate Project Manager Intern (Delivery Focus)',
    duration: '4 months',
    tools: ['Notion', 'Slack', 'Confluence', 'Google Sheets', 'Trello', 'Zoom', 'Google Drive'],
    challenges: 'Cerebry was rapidly growing, but operational chaos threatened to stall progress. The core challenge lay in bridging the disconnect between the academic content creators and the AI engineers powering the platform. Without clear workflows, priorities shifted constantly, leading to missed deadlines and duplicated efforts. Critical content frequently bypassed quality checks, causing errors to reach students and undermining trust in the product. The lack of visibility into project status meant problems were identified too late, often resulting in rushed fixes and frustrated teams.',
    projectManagementApproach: 'Conducted a root cause analysis before proposing any solutions, interviewing team members from content, engineering, and management to map where work was being lost, duplicated, or blocked. Identified three structural problems: undefined ownership between content and engineering for each content type, no real-time visibility into project status, and no structured handoff process between teams.\n\nDesigned a lightweight but rigorous delivery framework specifically for this team and this problem: defined ownership matrices, real-time progress dashboards visible to all stakeholders, structured weekly cross-team sync cadences with a standard agenda and decision log, and a formal content-to-engineering handoff process with quality gates.\n\nBuilt the framework to be sustainable without my direct involvement, the goal was to fix the system, not to become the system.',
    solutions: 'To overcome these challenges, I introduced a clear, scalable process that brought structure and predictability to the product delivery cycle. I established defined ownership for every task and created transparent workflows that connected academic content teams with AI engineers seamlessly. By designing a real-time progress tracking system, I gave stakeholders immediate visibility into project status and potential roadblocks, enabling faster decision-making and course correction. I also facilitated regular cross-functional syncs that broke down silos and aligned priorities across teams. These changes transformed the team\'s approach from reactive to proactive, accelerating delivery timelines while improving collaboration and focus.',
    impact: 'Three measurable delivery outcomes:\n\n30% reduction in sprint turnaround time, shipping AI features and content updates faster and more predictably, enabling the platform to respond to learner needs in near real-time.\n\n25% increase in personalised questions served weekly, directly improving learning outcomes at scale by giving the AI engine more high-quality, correctly formatted content to work with.\n\nEliminated the structural disconnect between academic content creators and AI engineers, reducing miscommunication blockers from a weekly occurrence to a managed exception through defined ownership, clear handoff criteria, and structured sync cadences.',
    category: 'edtech',
    keyProjectManagementDecisions: [
      'Chose process redesign over tooling, diagnosed that the team\'s issues were structural and behavioural, not caused by missing software. Resisted the temptation to solve misalignment by adding another project management platform.',
      'Introduced real-time dashboards visible to all stakeholders rather than status-update meetings, cutting meeting overhead while simultaneously increasing visibility and enabling faster decision-making.',
      'Defined explicit ownership boundaries for each content type between academic and engineering teams, resolving the primary source of duplicated effort and unclear accountability that was causing missed deadlines.',
      'Built the framework for sustainability, not dependency, explicitly documented the processes and trained team members so delivery predictability would continue after my internship ended.'
    ],
    projectDeliveryDetails: {
      'Project Type': 'AI-Powered Learning Platform, Process Redesign & Delivery',
      'Delivery Method': 'Agile Scrum (redesigned and implemented)',
      'Teams Managed': '3 (Academic Content, AI Engineering, Platform QA)',
      'My Role': 'Associate Project Manager',
      'Key Stakeholders': 'Founders, Content Lead, AI Engineering Lead',
      'Outcomes': '30% sprint reduction | 25% content output increase | Sustainable framework delivered'
    }
  },
  {
    id: 'ats-portal',
    title: 'Advanced ATS Job Portal',
    shortDescription: 'Designed a smart job portal integrated with an ATS to simplify recruitment for both job seekers and recruiters. Enabled skill-based matching, automated application tracking, and streamlined hiring workflows.',
    description: 'As the product manager, I drove the vision and execution of an advanced ATS-integrated job portal designed to transform hiring—simplifying how recruiters find the best talent and how candidates navigate the job search. My role spanned from deep market research to defining the product roadmap, prioritizing features, and aligning cross-functional teams.',
    coverImage: ATSRecruitmentImage,
    images: [],
    tags: ['Product Management', 'Product Roadmapping', 'UX Design', 'MVP Scoping', 'Problem Solving'],
    filterTags: ['0→1 Product Launches'],
    role: 'Associate Product Manager',
    tools: ['JIRA', 'Confluence', 'Trello', 'Slack', 'Figma', 'User Story Mapping', 'Agile Scrum', 'Roadmapping', 'Backlog Prioritization', 'Stakeholder Management', 'Cross-Functional Team Coordination'],
    challenges: 'Aligning diverse stakeholder requirements, from recruiters needing efficient candidate filtering to job seekers seeking intuitive application experiences. Managing scope and priorities without formal product launch resources.',
    solutions: 'Defined the product vision and roadmap based on stakeholder interviews and market research. Created detailed user stories and prioritized features to balance complexity and user impact. Worked closely with design and development teams to translate requirements into functional prototypes and managed sprints to ensure timely progress. Facilitated regular feedback sessions to iterate on usability and feature set.',
    impact: 'Delivered a production-ready product strategy package engineered for direct engineering handoff:\n\n• Competitive analysis of 6 existing ATS platforms, identifying key feature gaps and positioning opportunities\n• User personas for recruiter and candidate segments with distinct workflows, pain points, and success metrics\n• Prioritised backlog of 35+ user stories with acceptance criteria mapped to each\n• Annotated Figma prototype covering all core hiring workflows for both portals\n• Phased roadmap from MVP to V2 with estimated effort sizing and dependency sequencing\n\nThe package was structured so the engineering team could begin sprint planning immediately without further requirements clarification.',
    category: 'hrtech',
    keyProductDecisions: [
      'Designed dual-portal architecture (recruiter portal + candidate portal) as separate modules after user research revealed fundamentally different mental models, task flows, and success metrics for each user type.',
      'Prioritised skill-based matching as the core V1 differentiator after competitive analysis showed existing ATS platforms relied on keyword matching, creating a clear opportunity to deliver meaningfully better candidate-job fit.',
      'Cut 8 originally requested features from V1 scope after mapping them against primary user jobs-to-be-done, keeping V1 focused and executable before adding automation layers in V2.'
    ],
    projectDeliveryDetails: {
      'Project Type': '0→1 Product Strategy & Prototyping',
      'Delivery Method': 'Agile (backlog-driven)',
      'My Role': 'Associate Product Manager',
      'Key Stakeholders': 'Business Leadership, Design Team, Engineering Team',
      'Outcome': 'Complete product strategy package delivered, engineering-ready'
    }
  },
  {
    id: 'smart-spending-dashboard',
    title: 'Smart Spending App',
    shortDescription: 'Designed and developed a comprehensive personal finance dashboard that transforms raw transactions into actionable insights.',
    description: 'I started with a product hypothesis, not a technical architecture: most personal finance apps overwhelm users with data rather than enabling faster financial decisions. Before writing a line of code, I defined the MVP around two validated core flows, categorised spending trends and a real-time transactions feed, deliberately excluding budgeting tools, goal-setting, and investment tracking for V1. The engineering work followed the product decision. Not the other way around.\n\nThe Smart Spending Application is a personal finance dashboard designed to empower users with real-time insights into their spending behavior. Built using Java, Spring Boot, SQL for the backend and Angular, HTML, CSS, Bootstrap for the frontend, the application offers an intuitive, visual snapshot of monthly expenses, categorized intelligently for actionable financial decisions.',
    coverImage: SMART_SPENDING_IMG,
    images: [],
    tags: ['FinTech', 'Full-Stack Development', 'Product Strategy', 'UX Design', 'Agile Development', 'MVP Definition'],
    filterTags: ['Growth & Scaling'],
    role: 'Product Owner & Lead Developer (Personal Project)',
    tools: ['Java', 'Angular', 'Spring Boot', 'SQL', 'JIRA', 'Git', 'HTML', 'CSS', 'JavaScript'],
    challenges: 'Despite the growing need for financial awareness, many users struggle to track their spending across categories, leading to budget leaks and poor financial planning. The challenge was to build an end-to-end solution that not only processes raw transactional data but presents it in a way that\'s engaging, insightful, and immediately useful, all while maintaining backend robustness and frontend clarity.',
    solutions: 'To address this, I architected and built a full-stack smart dashboard that brought financial data to life. The core experience revolves around two main components: a dynamic monthly overview that uses charts to illustrate categorized spending trends, and a real-time recent transactions feed that surfaces expense details with contextual clarity. I developed APIs to fetch and update transaction data seamlessly, ensuring that the dashboard always reflected the user\'s current financial state. The UI was crafted to be clean, responsive, and informative, enabling users to go from confusion to clarity in seconds.',
    impact: 'The application did more than track expenses, it transformed financial awareness. By integrating real-time transaction tracking with visual analytics, it improved users\' financial transparency by 40%. The smart dashboard empowered users to decode their spending patterns at a glance, enabling smarter, faster decisions around budgeting and saving. This project not only showcased my ability to lead full-stack development but also demonstrated how thoughtful product design can deliver real, measurable value to users.',
    category: 'fintech',
    keyProductDecisions: [
      'Scoped V1 to two features only despite the temptation to build a comprehensive financial suite, validating that the core spending insight problem was solved before adding feature complexity.',
      'Chose visual-first design (charts over tables) after identifying that the drop-off point in existing apps was at the data comprehension stage, not the data entry stage.',
      'Explicitly designed the dashboard to enable decisions, not just display data, every visualisation was evaluated against the question: "does this help the user act differently?"'
    ],
    projectDeliveryDetails: {
      'Project Type': 'Personal Project, Full-Stack Product Build',
      'Stack': 'Java, Spring Boot, Angular, SQL',
      'My Role': 'Product Owner + Lead Developer',
      'Outcome': 'Functional product deployed'
    }
  }
];

// Ordered list for display
export const projectCategories: ProjectCategory[] = [
  {
    id: 'ecommerce',
    title: 'E-commerce & Digital Transformation',
    description: 'Enterprise-level e-commerce solutions and digital transformation initiatives for global brands.',
    projects: allProjects.filter(project => project.category === 'ecommerce')
  },
  {
    id: 'edtech',
    title: 'Educational Technology',
    description: 'AI-powered learning platforms and educational product development focused on personalized learning experiences.',
    projects: allProjects.filter(project => project.category === 'edtech')
  },
  {
    id: 'agritech',
    title: 'Agricultural Technology',
    description: 'AI-powered solutions empowering farmers with crop disease detection, pest management, and agricultural guidance.',
    projects: allProjects.filter(project => project.category === 'agritech')
  },
  {
    id: 'fintech',
    title: 'Financial Technology',
    description: 'Personal finance applications and smart spending solutions with data-driven insights.',
    projects: allProjects.filter(project => project.category === 'fintech')
  },
  {
    id: 'hrtech',
    title: 'HR Technology',
    description: 'Recruitment and talent management solutions with ATS integration and smart matching algorithms.',
    projects: allProjects.filter(project => project.category === 'hrtech')
  }
];

export const projects: ProjectType[] = allProjects;
