import type { ExperienceItem } from '@/types'

export const experiences: ExperienceItem[] = [
  {
    id: 'codametrix',
    role: 'Senior BI & Data Visualization Specialist, Team Lead',
    company: 'CodaMetrix Inc.',
    period: 'May 2022 – May 2026',
    summary:
      'Led BI modernization, analytics product strategy, and the data platform, partnering with customers, product, and engineering.',
    highlights: [
      'Spearheaded the end-to-end BI migration from Dundas to Tableau on Databricks, delivering $1.4M/year in impact by retiring legacy tools and reducing contractor spend.',
      'Led a team of analysts and contractors as a hands-on player-coach, and delivered volume, capacity, and productivity insights directly to the C-suite.',
      'Accelerated analytics delivery by 60%+ (weeks to days) with Databricks Apps and AI-augmented workflows, and built an LLM-powered conversational BI tool for plain-English querying.',
      'Built a Python rule-tracking framework that lifted automation rates ~3%, saving ~2,000 manual coding hours and ~$100K per month.',
      'Designed predictive denial analytics that surfaced ~$100K per quarter in avoided payer denials and quantified platform ROI for customer renewals.',
      'Architected 15+ customer-facing analytics products and self-service dashboards for 100+ daily users, eliminating 15+ ad hoc requests and saving ~60 analyst hours monthly.',
    ],
    technologies: [
      'Databricks',
      'Tableau',
      'Python',
      'scikit-learn',
      'SQL',
      'Redshift',
      'AWS S3',
      'Jenkins',
      'D3.js',
      'React',
      'Figma',
      'Lucid',
    ],
  },
  {
    id: 'teladoc',
    role: 'Senior Data Operations Analyst',
    company: 'Teladoc Health',
    period: 'Aug 2018 – Apr 2022',
    summary:
      'Promoted three times in four years, from Data Operations Analyst II to Senior Data Operations Analyst. Owned analytics, data engineering, fraud detection, and client delivery for the largest enterprise healthcare accounts.',
    highlights: [
      "Orchestrated Livongo's largest client implementation: 7 pilot programs, 2 expansions, and 7M covered lives (36% of total inbound volume).",
      'Prevented ~$5M per year in unnecessary spend with fraud and duplicate-account detection models that flagged ~5% of account volume.',
      'Designed inbound file pipelines across 20+ custom feeds for 8 large enterprise clients while overseeing 100+ automated feeds.',
      'Automated quality control and critical client file processing with Python and Jenkins, eliminating ~80 hours per month of manual review.',
      'Built a synthetic claims data generator to standardize testing across Engineering, and mentored 12 new hires from onboarding through full contribution.',
    ],
    technologies: ['Python', 'scikit-learn', 'SQL', 'PostgreSQL', 'Jenkins', 'AWS S3', 'SFTP', 'Metabase'],
  },
  {
    id: 'facebook',
    role: 'Data Analyst',
    company: 'Facebook Advertising Solutions India (Spectraforce)',
    period: 'Jun 2015 – Nov 2015',
    summary: 'Delivered analytics for high-spend enterprise advertising accounts and global brands.',
    highlights: [
      'Built automated KPI reporting pipelines in R and Excel/VBA that standardized performance benchmarking across high-spend enterprise advertising accounts.',
      'Led a high-visibility, real-time sentiment analytics project for a major international diplomatic event under a tight deadline, delivering audience-engagement insights that informed targeting and media spend.',
      'Delivered campaign optimizations using incrementality and attribution analysis to improve targeting precision and ROI for global brands.',
    ],
    technologies: ['R', 'Excel/VBA', 'SQL', 'Campaign Analytics', 'Sentiment Analysis'],
  },
  {
    id: 'musigma',
    role: 'Data Analyst',
    company: 'MuSigma Business Solutions Inc.',
    period: 'Aug 2013 – Apr 2015',
    summary:
      'Applied machine learning to dispatch and call center operations for a Fortune 100 technology company.',
    highlights: [
      'Designed dispatch optimization frameworks that identified $16.8M in potential savings: $6.3M in call costs and $10.5M in dispatch expenses.',
      'Engineered a real-time fraud detection classification engine with automated Power BI dashboards for call center operations.',
      'Developed a topic-modeling algorithm in R that categorized millions of unstructured records to identify digital self-service opportunities.',
      'Cut framework execution time from 8 hours to under 1 hour using Tableau, Excel/VBA, and R.',
    ],
    technologies: ['R', 'SAS', 'Tableau', 'Power BI', 'SQL', 'Python', 'Excel/VBA', 'Machine Learning'],
  },
]
