export default function Experience() {
  const experiences = [
    {
      company: 'NCR Voyix',
      role: 'Backend Engineer',
      duration: '2022 - Present',
      location: 'Self-Checkout Systems Division',
      description:
        'Building scalable microservices and distributed systems for retail point-of-sale solutions deployed across 100+ stores.',
      achievements: [
        {
          title: 'Coupon Service Platform',
          description:
            'Designed and deployed multi-coupon-type service (GS1, UPC, BSC, UBSC) serving 100+ stores',
          metrics: [
            '~1,000 RPS production',
            '5,000 RPS load tested',
            'p95 < 150ms latency',
            'Kubernetes HPA autoscaling',
          ],
        },
        {
          title: 'Configuration Service',
          description:
            'Zero-downtime config management with hierarchical inheritance and event-driven updates',
          metrics: [
            '15-20 min → 30-60 sec deployment',
            '5 min polling → ~100ms propagation',
            'Message queue integration',
          ],
        },
        {
          title: 'Edge Data Service',
          description:
            'Real-time data pipeline for cloud dashboards with Redis buffering and gRPC streaming',
          metrics: [
            '~5,000 events/second peak',
            'p95: 50-150ms edge-to-cloud',
            '3-second batching',
          ],
        },
        {
          title: 'Charts Automation Tool',
          description:
            'RAG-based LLM deployment automation with kubectl, Helm, and infrastructure tooling',
          metrics: [
            '90% time reduction',
            'Auto-installs via Homebrew/Chocolatey',
            'Vector DB with internal docs',
          ],
        },
        {
          title: 'TypeScript → Go Migration',
          description:
            'Led migration of critical services to Go for improved performance',
          metrics: [
            '60% memory reduction',
            '70% CPU reduction',
            'Improved scalability',
          ],
        },
      ],
    },
    {
      company: 'Cylogic',
      role: 'Software Engineer',
      duration: '2020 - 2022',
      location: 'Distributed File System (Cydrive)',
      description:
        'Developed P2P distributed file system based on IPFS with multi-platform support and enterprise features.',
      achievements: [
        {
          title: 'Apple Devices Implementation',
          description:
            'Built Cydrive for MacOS, iOS, and VisionOS with FileProvider integration',
          metrics: [
            '20% user base increase',
            '15% engagement increase',
            '10% fewer support tickets',
          ],
        },
        {
          title: 'Super Admin Enterprise Feature',
          description:
            'Centralized access control with AWS KMS integration and 24/7 availability',
          metrics: [
            '25% enterprise adoption increase',
            '15% retention increase',
            '30% downtime reduction',
          ],
        },
        {
          title: 'Electron Auto Updates',
          description:
            'Seamless update distribution via AWS S3 for desktop applications',
          metrics: [
            '50% faster delivery',
            '99.5% success rate',
            '30% fewer failures',
          ],
        },
        {
          title: 'Gob Serialization Optimization',
          description:
            'Migrated high-throughput endpoint from JSON to binary serialization',
          metrics: [
            '100s → 1s (10K elements)',
            '99% time reduction',
            '80% sync time improvement',
          ],
        },
        {
          title: 'Active DLP (Data Loss Prevention)',
          description:
            'File-level security policies with continuous monitoring and audit logging',
          metrics: [
            '40% breach reduction',
            'Compliance audit support',
            'Extended attributes integration',
          ],
        },
      ],
    },
  ];

  return (
    <section id="experience" className="section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            5+ years of building production systems with measurable impact
          </p>
        </div>

        <div className="space-y-12">
          {experiences.map((exp, expIndex) => (
            <div
              key={expIndex}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 animate-slide-up"
              style={{ animationDelay: `${expIndex * 0.2}s` }}
            >
              {/* Company Header */}
              <div className="border-l-4 border-blue-600 pl-6 mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-2xl font-bold text-foreground">
                    {exp.company}
                  </h3>
                  <span className="text-gray-600 dark:text-gray-400 font-medium">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-xl text-blue-600 dark:text-blue-400 mb-2">
                  {exp.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {exp.location}
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  {exp.description}
                </p>
              </div>

              {/* Achievements */}
              <div className="space-y-6">
                {exp.achievements.map((achievement, achIndex) => (
                  <div
                    key={achIndex}
                    className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <h4 className="text-lg font-semibold text-foreground mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300 mb-3">
                      {achievement.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {achievement.metrics.map((metric, metricIndex) => (
                        <span
                          key={metricIndex}
                          className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm font-medium"
                        >
                          ✓ {metric}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
