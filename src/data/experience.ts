import type { ExperienceItem } from '@/types'

export const experiences: ExperienceItem[] = [
  {
    id: 'codametrix',
    role: 'Senior BI & Data Visualization Specialist, Team Lead',
    company: 'CodaMetrix Inc.',
    period: 'May 2022 – May 2026',
    summary:
      'Led BI modernization and analytics delivery on Databricks for an AI-powered medical coding platform.',
    highlights: [
      'Led a team of 10+ analysts and engineers as a hands-on player-coach, from Agile sprints and resource planning to onboarding and mentoring.',
      'Led the Dundas-to-Tableau migration on Databricks, delivering $1.4M/year in impact by retiring Dundas, reducing contractor spend, and building to scale.',
      'Architected 15+ customer-facing analytics products and launched self-service dashboards used daily by 100+ customer and internal users.',
      'Built predictive models that forecast payer denials, surfacing ~$100K per quarter in avoided denials.',
      'Created a rule-tracking framework that saved ~$100K and ~3,000 team hours of manual coding per month.',
      'Delivered workforce capacity and productivity analytics to the CEO, CFO, and Board to guide growth, headcount, and investment decisions.',
    ],
    technologies: ['Databricks', 'Tableau', 'Python', 'SQL', 'Redshift', 'AWS S3', 'Jenkins', 'D3.js', 'React'],
  },
  {
    id: 'teladoc',
    role: 'Senior Data Operations Analyst',
    company: 'Teladoc Health (Livongo)',
    period: 'Aug 2018 – Apr 2022',
    summary:
      'Promoted three times in four years while owning data pipelines and analytics for the largest enterprise healthcare accounts.',
    highlights: [
      "Led inbound data architecture for the company's largest enterprise implementation, covering 7M lives.",
      'Managed 20+ custom client feeds and oversaw 100+ automated feeds through SFTP and S3 ingestion pipelines.',
      'Built fraud and duplicate-account detection that prevented ~$5M per year in unnecessary spend.',
      'Automated file validation, error reporting, and data quality checks with Python and Jenkins, replacing manual review.',
      'Developed synthetic claims data generators with zero PHI/PII exposure and revamped onboarding for 12 new hires.',
    ],
    technologies: ['Python', 'SQL', 'PostgreSQL', 'Jenkins', 'AWS S3', 'SFTP', 'Metabase'],
  },
  {
    id: 'facebook',
    role: 'Data Analyst',
    company: 'Facebook Advertising Solutions (via Spectraforce)',
    period: 'Jun 2015 – Nov 2015',
    summary:
      'Delivered enterprise-scale advertising analytics for high-spend enterprise accounts.',
    highlights: [
      'Built automated KPI reporting pipelines in R and Excel/VBA that standardized performance benchmarking across high-spend enterprise advertising accounts.',
      'Led a high-visibility, real-time sentiment analytics project for a major international diplomatic event, delivering instant audience-engagement insights under a high-stakes deadline.',
      'Delivered large-scale campaign optimizations that improved targeting precision and ROI for global brands.',
    ],
    technologies: ['R', 'Excel/VBA', 'SQL', 'Campaign Analytics', 'Sentiment Analysis'],
  },
  {
    id: 'musigma',
    role: 'Data Analyst',
    company: 'MuSigma Business Solutions',
    period: 'Aug 2013 – Apr 2015',
    summary:
      'Applied machine learning to service and call center operations for a Fortune 100 technology client.',
    highlights: [
      'Engineered a supervised machine learning process that automated fraud detection and dispatch analysis using unstructured call logs.',
      'Developed a topic-modeling algorithm in R that categorized millions of records and showed where calls could move to digital self-service.',
      'Identified $16.8M in potential annual savings: $6.3M in call costs and $10.5M in dispatch expenses.',
      'Built Power BI dashboards that showed the impact of the machine learning analytics.',
      'Cut report execution time from 8 hours to under 60 minutes.',
    ],
    technologies: ['R', 'SAS', 'Tableau', 'Power BI', 'SQL', 'Python', 'Excel/VBA', 'Machine Learning'],
  },
]
