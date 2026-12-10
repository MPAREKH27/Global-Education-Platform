import { Course, StudentState, SubscriptionPlan } from '../types/education';

export const HERO_IMAGE = '/src/assets/images/hero_global_academy_1796912335453.jpg';
export const INSTRUCTOR_AVATAR = '/src/assets/images/avatar_instructor_lead_1796912338420.jpg';
export const CREDENTIAL_BANNER_IMAGE = '/src/assets/images/banner_credential_seal_1796912336275.jpg';

export const COURSES: Course[] = [
  {
    id: 'course-distributed-ai',
    slug: 'applied-distributed-ai-systems',
    code: 'CS-410',
    title: 'Applied Distributed AI Systems',
    subtitle: 'Fault-tolerant inference clusters, model routing, and multi-region latency engineering.',
    discipline: 'Computer Science',
    level: 'Intermediate',
    durationWeeks: 8,
    creditHours: 24,
    priceUsd: 249,
    includedInPro: true,
    instructorName: 'Dr. Clara Lindqvist',
    instructorRole: 'Chair of Distributed Computing',
    instructorInstitution: 'Zurich Systems Institute',
    coverImage: '/src/assets/images/course_distributed_ai_1796912335400.jpg',
    outcomes: [
      'Architect multi-node GPU inference pipelines with predictable tail latency.',
      'Implement dynamic batching, KV-cache partitioning, and graceful degradation.',
      'Audit model throughput, token economics, and regional failover SLAs.'
    ],
    modules: [
      {
        id: 'mod-ai-1',
        title: 'Module 1: Cluster Topology & Batch Scheduling',
        lessons: [
          {
            id: 'les-ai-1',
            title: 'Continuous Batching & Memory Paging',
            durationMinutes: 28,
            summary:
              'Examine how modern inference servers pack variable-length token streams into unified GPU memory pages without blocking short requests.',
            keyTakeaways: [
              'Paged attention reduces KV-cache fragmentation below 4%.',
              'Iteration-level scheduling eliminates head-of-line blocking.',
              'Memory bandwidth, not FLOPS, dominates autoregressive decode latency.'
            ],
            readingExcerpt:
              'When serving concurrent global learners, static batching leaves compute units idle whenever one sequence finishes early. By partitioning attention key-value blocks into fixed-size virtual pages, schedulers reclaim memory instantaneously across active streams.',
            quiz: {
              id: 'q-ai-1',
              prompt: 'What primary bottleneck governs the token-generation decode phase in large models?',
              options: [
                'High-bandwidth GPU memory (HBM) bandwidth',
                'DNS resolution overhead on client browsers',
                'Disk write throughput for static CSS bundles'
              ],
              correctIndex: 0,
              explanation:
                'Autoregressive decoding reads model weights and KV-cache pages for every generated token, making memory bandwidth the critical constraint.'
            }
          },
          {
            id: 'les-ai-2',
            title: 'Speculative Decoding & Routing Policies',
            durationMinutes: 32,
            summary:
              'Design tiered draft-and-verify pipelines that preserve exact output distributions while cutting median response time in half.',
            keyTakeaways: [
              'Small draft models propose K candidate tokens verified in one parallel pass.',
              'Rejection sampling guarantees mathematically identical token probabilities.',
              'Semantic routers route simple queries to compact models before escalating.'
            ],
            readingExcerpt:
              'A global platform serves mixed workloads ranging from glossary lookups to multi-step code synthesis. Pairing a 1.5B draft verifier with a frontier verifier unlocks 2.1x speedups without degrading grading accuracy.',
            quiz: {
              id: 'q-ai-2',
              prompt: 'Why does speculative decoding preserve exact target-model output quality?',
              options: [
                'It truncates responses after 50 tokens',
                'The target model verifies draft tokens in parallel using rejection sampling',
                'It disables attention layers during verification'
              ],
              correctIndex: 1,
              explanation:
                'Parallel verification checks draft tokens against the target distribution and accepts only valid tokens.'
            }
          }
        ]
      },
      {
        id: 'mod-ai-2',
        title: 'Module 2: Global Reliability & Observability',
        lessons: [
          {
            id: 'les-ai-3',
            title: 'Multi-Region Failover & Circuit Breakers',
            durationMinutes: 26,
            summary:
              'Build resilient edge-to-origin gateways capable of shifting inference traffic across continents during regional saturation.',
            keyTakeaways: [
              'Health probes must measure time-to-first-token (TTFT), not HTTP 200 pings.',
              'Token-bucket rate limiters protect downstream model pools from burst spikes.',
              'Idempotency keys prevent duplicate billing during network retries.'
            ],
            readingExcerpt:
              'A regional GPU cluster can report healthy HTTP status while queueing requests for 14 seconds. Production gateways track rolling P95 time-to-first-token and trip circuit breakers before user-facing timeouts occur.',
            quiz: {
              id: 'q-ai-3',
              prompt: 'Which health metric best detects an overloaded inference cluster early?',
              options: [
                'Rolling P95 Time-To-First-Token (TTFT)',
                'Total number of registered domain names',
                'Static HTML file byte count'
              ],
              correctIndex: 0,
              explanation:
                'Rising P95 TTFT directly reflects queue buildup inside the inference scheduler before hard timeouts happen.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-global-macro',
    slug: 'global-macroeconomics-trade-strategy',
    code: 'EC-305',
    title: 'Global Macroeconomics & Trade Strategy',
    subtitle: 'Cross-border capital flows, currency regimes, and resilient supply corridor planning.',
    discipline: 'Global Business',
    level: 'Executive',
    durationWeeks: 6,
    creditHours: 18,
    priceUsd: 199,
    includedInPro: true,
    instructorName: 'Prof. Henrik Lindholm',
    instructorRole: 'Senior Fellow in International Trade',
    instructorInstitution: 'Nordic School of Economics',
    coverImage: '/src/assets/images/course_global_macro_1796912335851.jpg',
    outcomes: [
      'Interpret central bank liquidity cycles and sovereign yield curve shifts.',
      'Evaluate currency hedging strategies for multi-market subscription businesses.',
      'Model regional trade tariffs and near-shoring cost sensitivities.'
    ],
    modules: [
      {
        id: 'mod-ec-1',
        title: 'Module 1: Monetary Policy & Exchange Regimes',
        lessons: [
          {
            id: 'les-ec-1',
            title: 'Real Interest Rates & Capital Allocation',
            durationMinutes: 24,
            summary:
              'Analyze how inflation-adjusted policy rates redirect institutional capital across emerging and developed markets.',
            keyTakeaways: [
              'Real yields drive cross-border carry trades and SaaS valuation multiples.',
              'Purchasing power parity holds over multi-year horizons, rarely quarter-to-quarter.',
              'Localized pricing tiers stabilize subscriber retention during FX volatility.'
            ],
            readingExcerpt:
              'Digital education platforms collect tuition across forty currencies while incurring compute and faculty costs primarily in USD and EUR. Understanding real rate differentials allows operators to hedge treasury exposure methodically.',
            quiz: {
              id: 'q-ec-1',
              prompt: 'How do global platforms reduce subscriber churn during local currency depreciation?',
              options: [
                'Adopt localized purchasing-power pricing tiers with multi-currency settlement',
                'Remove annual billing options entirely',
                'Require manual wire transfers for monthly renewals'
              ],
              correctIndex: 0,
              explanation:
                'Purchasing-power-aligned local pricing preserves affordability while treasury hedging absorbs FX swings.'
            }
          },
          {
            id: 'les-ec-2',
            title: 'Trade Corridors & Regulatory Alignment',
            durationMinutes: 30,
            summary:
              'Map digital services taxation, VAT compliance, and cross-border credential recognition frameworks.',
            keyTakeaways: [
              'Destination-based VAT applies to digital courses in over 85 jurisdictions.',
              'Mutual recognition agreements simplify corporate tuition reimbursement.',
              'Clear invoice metadata reduces B2B procurement cycle time.'
            ],
            readingExcerpt:
              'Selling accredited education globally requires treating tax compliance and credential verification as core product architecture rather than afterthoughts.',
            quiz: {
              id: 'q-ec-2',
              prompt: 'What tax rule governs most cross-border online course sales today?',
              options: [
                'Destination-based VAT/GST determined by the learner’s jurisdiction',
                'Zero reporting requirements for digital goods',
                'Flat customs duties based on file weight'
              ],
              correctIndex: 0,
              explanation:
                'Most countries tax digital educational downloads and subscriptions based on the buyer’s verified location.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-systems-design',
    slug: 'architectural-product-systems-design',
    code: 'PD-220',
    title: 'Architectural Product & Systems Design',
    subtitle: 'Design tokens, accessible multi-brand component libraries, and editorial typography.',
    discipline: 'Product Design',
    level: 'Intermediate',
    durationWeeks: 7,
    creditHours: 21,
    priceUsd: 219,
    includedInPro: true,
    instructorName: 'Elena Vance, MDes',
    instructorRole: 'Principal Design Systems Architect',
    instructorInstitution: 'Basel Guild of Form',
    coverImage: '/src/assets/images/course_systems_design_1796912336091.jpg',
    outcomes: [
      'Construct scalable semantic token architectures across light and dark surfaces.',
      'Apply strict WCAG AA contrast ratios and spatial grid mathematics.',
      'Translate editorial hierarchy into responsive storefront and dashboard layouts.'
    ],
    modules: [
      {
        id: 'mod-pd-1',
        title: 'Module 1: Spatial Math & Typographic Rhythm',
        lessons: [
          {
            id: 'les-pd-1',
            title: 'Grid Proportions & Optical Balance',
            durationMinutes: 25,
            summary:
              'Master nested corner radii, 60-30-10 color budgeting, and tabular numeral alignment across dense data views.',
            keyTakeaways: [
              'Inner radius equals outer radius minus container padding.',
              'Tabular numerals prevent horizontal jitter in pricing and progress tables.',
              'Whitespace and 1px hairline rules replace heavy drop-shadow card nesting.'
            ],
            readingExcerpt:
              'Great digital classrooms recede behind the material. When typography carries clear hierarchy and every border maintains consistent 1px restraint, students focus on comprehension rather than interface chrome.',
            quiz: {
              id: 'q-pd-1',
              prompt: 'Why should pricing tables and progress metrics enforce tabular numerals?',
              options: [
                'Every digit shares equal width so columns align vertically without jitter',
                'It increases font file download size',
                'It converts numbers into uppercase letters'
              ],
              correctIndex: 0,
              explanation:
                'Tabular figures give each numeral uniform advance width, keeping decimal points and percentages aligned.'
            }
          },
          {
            id: 'les-pd-2',
            title: 'Accessible Contrast & Multi-Signal States',
            durationMinutes: 22,
            summary:
              'Design status indicators and form feedback that remain unambiguous under color-vision deficiency.',
            keyTakeaways: [
              'Pair semantic colors with explicit text labels or unmistakable icons.',
              'Maintain 4.5:1 minimum contrast for body prose and 3:1 for display headlines.',
              'Honor prefers-reduced-motion across all transitions.'
            ],
            readingExcerpt:
              'Never rely on green or red dots alone to signal a passed exam or failed payment. Every state change needs clear prose and accessible focus management.',
            quiz: {
              id: 'q-pd-2',
              prompt: 'What is the minimum WCAG AA contrast ratio for standard body copy?',
              options: ['4.5:1', '1.8:1', '2.2:1'],
              correctIndex: 0,
              explanation:
                'WCAG AA requires at least 4.5:1 luminance contrast for normal-sized text.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-climate-finance',
    slug: 'climate-finance-carbon-accounting',
    code: 'CP-312',
    title: 'Climate Finance & Carbon Accounting',
    subtitle: 'Scope 1–3 emissions auditing, green bond underwriting, and transition risk modeling.',
    discipline: 'Climate & Policy',
    level: 'Executive',
    durationWeeks: 6,
    creditHours: 18,
    priceUsd: 189,
    includedInPro: true,
    instructorName: 'Dr. Amara Okafor',
    instructorRole: 'Director of Sustainable Capital',
    instructorInstitution: 'Geneva Climate Lab',
    diagramVariant: 'climate',
    outcomes: [
      'Audit corporate Scope 1, 2, and 3 supply-chain inventories under GHG Protocol.',
      'Price transition risk and verify third-party carbon removal registries.',
      'Structure blended-finance instruments for clean grid infrastructure.'
    ],
    modules: [
      {
        id: 'mod-cp-1',
        title: 'Module 1: Carbon Ledgers & Verification',
        lessons: [
          {
            id: 'les-cp-1',
            title: 'GHG Protocol & Audit Trails',
            durationMinutes: 27,
            summary:
              'Trace emission factors from utility meters through upstream supplier disclosures with auditable precision.',
            keyTakeaways: [
              'Scope 3 often represents over 70% of total enterprise footprint.',
              'Primary supplier telemetry outperforms spend-based averages.',
              'Double-counting prevention requires serialized registry retirement.'
            ],
            readingExcerpt:
              'Credible decarbonization starts with verifiable measurement. Financial institutions increasingly tie borrowing spreads directly to audited year-over-year intensity reductions.',
            quiz: {
              id: 'q-cp-1',
              prompt: 'Which emissions category covers indirect upstream and downstream value-chain activity?',
              options: ['Scope 3', 'Scope 1', 'Scope 0'],
              correctIndex: 0,
              explanation:
                'Scope 3 encompasses indirect emissions across suppliers, logistics, and product lifecycle use.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-headless-commerce',
    slug: 'headless-commerce-storefront-engineering',
    code: 'CS-340',
    title: 'Headless Commerce & Storefront Engineering',
    subtitle: 'Shopify Liquid storefronts, WordPress LMS architectures, webhook billing, and edge caching.',
    discipline: 'Computer Science',
    level: 'Intermediate',
    durationWeeks: 8,
    creditHours: 24,
    priceUsd: 229,
    includedInPro: true,
    instructorName: 'Mateo Alvarez',
    instructorRole: 'Staff Commerce Architect',
    instructorInstitution: 'Meridian Engineering Guild',
    diagramVariant: 'commerce',
    outcomes: [
      'Build modular Shopify Liquid sections and WordPress LearnDash/WooCommerce hooks.',
      'Synchronize recurring subscription entitlements via signed webhooks.',
      'Design zero-latency checkout drawers with promotional validation.'
    ],
    modules: [
      {
        id: 'mod-hc-1',
        title: 'Module 1: Storefront & Entitlement Architecture',
        lessons: [
          {
            id: 'les-hc-1',
            title: 'Decoupled Catalogs & Webhook Entitlements',
            durationMinutes: 29,
            summary:
              'Connect Shopify or WooCommerce checkout events cleanly to student enrollment and certificate issuance tables.',
            keyTakeaways: [
              'Verify HMAC signatures on every commerce webhook before granting course access.',
              'Idempotent order handlers prevent duplicate student enrollment records.',
              'Separate catalog caching from personalized student progress endpoints.'
            ],
            readingExcerpt:
              'Whether powered by Shopify Liquid or a headless WordPress REST API, commerce platforms excel at tax, currency, and checkout—while the LMS owns lesson state and verifiable credentials.',
            quiz: {
              id: 'q-hc-1',
              prompt: 'Why must an LMS verify HMAC signatures on incoming Shopify or WooCommerce webhooks?',
              options: [
                'To confirm the payment event genuinely originated from the commerce provider',
                'To compress JPEG course thumbnails',
                'To bypass HTTPS encryption'
              ],
              correctIndex: 0,
              explanation:
                'HMAC signature verification prevents forged webhook requests from unlocking paid courses or subscriptions.'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-executive-leadership',
    slug: 'executive-leadership-across-borders',
    code: 'GB-280',
    title: 'Executive Leadership Across Borders',
    subtitle: 'Distributed engineering orgs, asynchronous decision memos, and global talent retention.',
    discipline: 'Global Business',
    level: 'Foundational',
    durationWeeks: 5,
    creditHours: 15,
    priceUsd: 179,
    includedInPro: true,
    instructorName: 'Dr. Kenji Takahashi',
    instructorRole: 'Dean of Global Management',
    instructorInstitution: 'Tokyo Civic University',
    diagramVariant: 'leadership',
    outcomes: [
      'Establish written decision cultures across twelve time zones.',
      'Run structured quarterly capability reviews and mentorship ladders.',
      'Align remote regional hubs around measurable outcome metrics.'
    ],
    modules: [
      {
        id: 'mod-gb-1',
        title: 'Module 1: Asynchronous Organizational Craft',
        lessons: [
          {
            id: 'les-gb-1',
            title: 'High-Clarity Written Memos & Decision Logs',
            durationMinutes: 21,
            summary:
              'Replace status meetings with crisp six-page proposals and explicit single-threaded owners.',
            keyTakeaways: [
              'Every strategic decision requires a named decider and explicit review date.',
              'Written context equalizes participation for non-native speakers across regions.',
              'Separate exploration threads from execution commitments.'
            ],
            readingExcerpt:
              'When teams span Singapore, Berlin, and Toronto, real-time meetings privilege whoever happens to be awake. High-clarity written decision logs turn time-zone spread into continuous 24-hour momentum.',
            quiz: {
              id: 'q-gb-1',
              prompt: 'How do written decision memos improve inclusion in global distributed teams?',
              options: [
                'They give every time zone equal time to read, reflect, and contribute thoughtfully',
                'They restrict decision making to a single office building',
                'They eliminate project deadlines'
              ],
              correctIndex: 0,
              explanation:
                'Asynchronous memos allow colleagues across all time zones and language backgrounds to review and respond equitably.'
            }
          }
        ]
      }
    ]
  }
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Scholar Free',
    audience: 'For individual explorers sampling foundational tracks',
    monthlyPriceUsd: 0,
    annualPriceUsd: 0,
    courseAccessLimit: 'First lesson of all 6 tracks',
    certificateLimit: 'Pay-per-course certificates',
    supportLevel: 'Community study forums',
    features: [
      'Open syllabus previews and reading excerpts',
      'Interactive comprehension quiz samples',
      'Purchase any single course à la carte',
      'Public certificate verification tool'
    ]
  },
  {
    id: 'pro',
    name: 'Global Pro',
    audience: 'For dedicated professionals earning accredited credentials',
    monthlyPriceUsd: 49,
    annualPriceUsd: 39,
    courseAccessLimit: 'Unlimited access to all 6 courses',
    certificateLimit: 'Unlimited verified PDF & SVG certificates',
    supportLevel: 'Priority mentor feedback within 24h',
    features: [
      'Full interactive curriculum across every discipline',
      'Unlimited official serial-numbered certificates',
      'Downloadable executive study briefs & quizzes',
      'Shopify Liquid & WordPress LMS export templates'
    ]
  },
  {
    id: 'team',
    name: 'Team & University',
    audience: 'For organizations training 5 to 250+ global learners',
    monthlyPriceUsd: 169,
    annualPriceUsd: 129,
    courseAccessLimit: 'Unlimited catalog + 15 team seats included',
    certificateLimit: 'Co-branded institutional credentials',
    supportLevel: 'Dedicated academic advisor & SSO',
    features: [
      '15 transferable learner seats with progress ledger',
      'Consolidated VAT invoicing & procurement receipts',
      'Custom cohort pacing & quarterly skill reporting',
      'White-label Shopify & WordPress deployment pack'
    ]
  }
];

export const INITIAL_STUDENT_STATE: StudentState = {
  studentName: 'Maya Lin-Kowalski',
  studentEmail: 'maya.learner@meridian.edu',
  region: 'Singapore · APAC',
  activePlanId: 'free',
  activeCadence: 'annual',
  enrollments: {
    'course-global-macro': {
      courseId: 'course-global-macro',
      enrolledAt: '2026-11-14',
      completedLessonIds: ['les-ec-1'],
      quizScores: { 'les-ec-1': true },
      lastAccessedLessonId: 'les-ec-2'
    },
    'course-executive-leadership': {
      courseId: 'course-executive-leadership',
      enrolledAt: '2026-10-02',
      completedLessonIds: ['les-gb-1'],
      quizScores: { 'les-gb-1': true },
      lastAccessedLessonId: 'les-gb-1'
    }
  },
  certificates: [
    {
      id: 'cert-gb-280',
      verificationCode: 'MA-2026-8410',
      courseId: 'course-executive-leadership',
      courseTitle: 'Executive Leadership Across Borders',
      discipline: 'Global Business',
      studentName: 'Maya Lin-Kowalski',
      instructorName: 'Dr. Kenji Takahashi',
      instructorRole: 'Dean of Global Management',
      creditHours: 15,
      issuedAt: '2026-10-19'
    }
  ],
  orders: [
    {
      id: 'ord-1001',
      orderNumber: 'MA-2026-1042',
      createdAt: '2026-11-14',
      itemsSummary: 'Global Macroeconomics & Trade Strategy (EC-305)',
      totalUsd: 199,
      billingType: 'One-Time Enrollment',
      status: 'Confirmed'
    },
    {
      id: 'ord-1000',
      orderNumber: 'MA-2026-0987',
      createdAt: '2026-10-02',
      itemsSummary: 'Executive Leadership Across Borders (GB-280)',
      totalUsd: 179,
      billingType: 'One-Time Enrollment',
      status: 'Confirmed'
    }
  ]
};
