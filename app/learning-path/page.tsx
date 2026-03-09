import { Metadata } from 'next';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';

export const metadata: Metadata = {
  title: 'Learning Path - Portfolio',
  description: 'My learning journey and courses I am following',
};

const learningPaths = [
  {
    title: 'Relational Database Management',
    platform: 'kiritcyanpine - self hosted',
    url: 'https://kiritocyanpine.github.io/learn-rdbms/',
    status: 'in-progress',
  },
];

export default function LearningPathPage() {
  const inProgress = learningPaths.filter((p) => p.status === 'in-progress');
  const completed = learningPaths.filter((p) => p.status === 'completed');
  const planned = learningPaths.filter((p) => p.status === 'planned');

  const StatusBadge = ({ status }: { status: string }) => {
    const colors = {
      'in-progress':
        'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      completed:
        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      planned: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
    };
    return (
      <span
        className={`px-3 py-1 rounded-full text-sm font-medium ${colors[status as keyof typeof colors]}`}
      >
        {status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ')}
      </span>
    );
  };

  const PathCard = ({ path }: { path: (typeof learningPaths)[0] }) => (
    <a
      href={path.url}
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md dark:hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600 transition-all"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400">
            {path.title}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            {path.platform}
          </p>
        </div>
        <StatusBadge status={path.status} />
      </div>
    </a>
  );

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-white dark:bg-gray-900 pt-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Learning Path
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-12">
            My learning journey and courses I am following
          </p>

          {/* In Progress */}
          {inProgress.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Currently Learning
              </h2>
              <div className="grid gap-4">
                {inProgress.map((path) => (
                  <PathCard key={path.url} path={path} />
                ))}
              </div>
            </div>
          )}

          {/* Completed */}
          {completed.length > 0 && (
            <div className="mb-12">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Completed
              </h2>
              <div className="grid gap-4">
                {completed.map((path) => (
                  <PathCard key={path.url} path={path} />
                ))}
              </div>
            </div>
          )}

          {/* Planned */}
          {planned.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Planned
              </h2>
              <div className="grid gap-4">
                {planned.map((path) => (
                  <PathCard key={path.url} path={path} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
