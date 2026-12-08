/* All wording shared by both looks. Edit here once; b.html and c.html both update. */
window.SITE = {
  resume: '/site/resume.html',

  /* Homepage headings, in this order. A card goes under the one named in its `group`.
     A new group name gets its own heading automatically. */
  groups: ['Automate the busywork', 'Keep systems fast and reliable', 'Make data usable'],

  work: [
    { cat: 'AI & Automation', kind: 'Real work', title: 'YouTube production pipeline', group: 'Automate the busywork',
      line: '41,000+ subscribers. Per-video production time cut 65%.',
      href: '/site/work/youtube-pipeline.html' },
    { cat: 'AI & Automation', kind: 'Demo', title: 'Knowledge-base AI agent', group: 'Make data usable',
      line: 'Answers only from the documents you load. Needs your own Claude API key.',
      href: '/demos/ai-agent.html' },
    { cat: 'AI & Automation', kind: 'Demo', title: 'Job Seeker AI', group: 'Automate the busywork',
      line: 'Tailors a resume and cover letter to a job description. Needs your own Claude API key.',
      href: '/demos/job-seeker.html' },
    { cat: 'Data & Databases', kind: 'Real work', title: 'Monitoring and alerting system', group: 'Keep systems fast and reliable',
      line: 'Cut incident response time by 2+ hours a day.',
      href: '/site/work/monitoring-alerting.html' },
    { cat: 'Data & Databases', kind: 'Real work', title: 'Query performance rework', group: 'Keep systems fast and reliable',
      line: 'Execution time cut 35% on clinical trial systems.',
      href: '/site/work/query-performance.html' },
    { cat: 'Data & Databases', kind: 'Real work', title: 'Database release automation', group: 'Automate the busywork',
      line: 'Backend workload cut 60%.',
      href: '/site/work/release-automation.html' },
    { cat: 'Data & Databases', kind: 'Demo', title: 'Data migration workflow', group: 'Make data usable',
      line: 'Map, transform, load and reconcile, shown on made-up data.',
      href: '/demos/data-migration.html' },
    { cat: 'Analysis & Ops', kind: 'Demo', title: 'Support Ops dashboard', group: 'Make data usable',
      line: 'Ticket, SLA and AI triage views on sample data.',
      href: '/demos/support-ops-dashboard.html' },
    { cat: 'Analysis & Ops', kind: 'Demo', title: 'Workday test plan generator', group: 'Keep systems fast and reliable',
      line: 'Builds test steps from reusable templates.',
      href: '/demos/workday-test-plan.html' }
  ],

  method: [
    ['Give it context', 'Clear background, firm boundaries and a precise ask before any output.'],
    ['Let it do the heavy lifting', 'Drafting queries, documentation, triage and repetitive production.'],
    ['Check it against reality', 'Verify results against the data. AI is a faster route, not a shortcut around rigor.']
  ],
  guide: '/demos/llm-resource.html',

  experience: [
    { when: '2020 – Present', role: 'Independent creator and automation developer', org: 'SoothyDJ',
      text: 'YouTube channel with 41,000+ subscribers and an automated Python and AI production pipeline.' },
    { when: '2007 – 2019', role: 'Application Systems Analyst III', org: 'Signant Health, Bracket Division',
      text: 'Data infrastructure for 50+ concurrent clinical trial programs. Monitoring, performance, release automation, requirements and training.' },
    { when: '2005 – 2007', role: 'Public Service Aide, database work', org: 'City and County of San Francisco',
      text: 'SQL Server views, procedures and functions, and GIS exports for planning.' },
    { when: '2005 – 2006', role: 'E-Commerce Auction Planner', org: 'HMR Group',
      text: 'Redesigned the listing workflow, doubling auction output. Managed a team of 6.' }
  ],
  education: 'B.S. Management Information Systems, San Jose State University',
  skills: ['SQL Server', 'Oracle', 'Python', 'C# / .NET', 'JavaScript', 'LLM-assisted analysis', 'Prompt design',
           'Workflow automation', 'Requirements gathering', 'Root cause analysis', 'Git', 'Agile / Scrum']
};
