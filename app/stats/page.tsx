export const dynamic = 'force-dynamic';

import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import { getViewsServerAction } from '../actions/getAndSetViewsServerAction';
import { getLoveCountServerAction } from '../actions/getAndSetLoveCountServerAction';
import LoveButtonComponent from './LoveButtonComponent';
import { getGitHubStatsServerAction } from '../actions/getGitHubStatsServerAction';
import GitHubGraphs from './GitHubGraphs';
import Pager from '@/components/pager';
import { websiteData } from '@/constants/website-data';

const StatCard = ({
  title,
  value,
  className = '',
}: {
  title: string;
  value: string | number;
  className?: string;
}) => (
  <div
    className={`card h-full w-full rounded-xl border border-border/60 p-4 transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-sm sm:p-5 ${className}`}
  >
    <div className="card-content flex min-h-20 flex-col justify-between gap-2">
      <h3 className="card-title text-sm font-medium text-muted-foreground">
        {title}
      </h3>
      <span className="card-value text-3xl font-bold leading-none tracking-tight sm:text-4xl">
        {value}
      </span>
    </div>
  </div>
);

const Stats = async () => {
  const views = await getViewsServerAction();
  const loveCount = await getLoveCountServerAction();
  const githubStats = await getGitHubStatsServerAction();

  const githubStatCards = [
    {
      title: 'Hireable',
      value:
        githubStats.hireable === true
          ? 'Yes'
          : githubStats.hireable === false
            ? 'No'
            : undefined,
      className: githubStats.hireable ? 'bg-green-500/20' : '',
    },
    {
      title: 'Total Public Repositories',
      value: githubStats.public_repos,
    },
    {
      title: 'Followers',
      value: githubStats.followers,
    },
    {
      title: 'Following',
      value: githubStats.following,
    },
    {
      title: 'Current Company',
      value: githubStats.company || websiteData.experience[0].company,
    },
    {
      title: 'Location',
      value: githubStats.location || websiteData.personal.location,
    },
  ];

  return (
    <>
      {/* About this portfolio */}
      <PageHeader>
        <PageHeaderHeading className="text-3xl sm:text-4xl">Portfolio Stats</PageHeaderHeading>
        <PageHeaderDescription className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground sm:text-xl">
          Views, appreciation, and GitHub profile metrics.
        </PageHeaderDescription>
      </PageHeader>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 md:grid-cols-2">
        <div className="group relative flex min-h-52 flex-col overflow-hidden rounded-xl border border-border/60 bg-card/50 p-5 shadow-sm backdrop-blur-sm text-card-foreground transition-all duration-300 sm:p-8">
          <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-linear-to-br from-primary/5 to-transparent group-hover:opacity-100"></div>

          <div className="relative z-10 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary/70"
              >
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>Total Views</span>
            </h3>
            <div className="h-px w-full bg-muted/60"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center flex-1 py-6">
            {views.success === true ? (
              <p className="text-4xl font-bold text-primary sm:text-5xl">{views.message}</p>
            ) : (
              <p className="text-base font-medium text-muted-foreground sm:text-lg">
                Failed to fetch views
              </p>
            )}
            {views.success && (
              <p className="text-sm text-muted-foreground text-center mt-4 max-w-[80%]">
                Unique page visits since April 2025
              </p>
            )}
          </div>
        </div>

        <div className="group relative flex min-h-52 flex-col overflow-hidden rounded-xl border border-border/60 bg-card/50 p-5 shadow-sm backdrop-blur-sm text-card-foreground transition-all duration-300 sm:p-8">
          <div className="absolute inset-0 transition-opacity duration-500 opacity-0 bg-linear-to-br from-rose-500/5 to-transparent group-hover:opacity-100"></div>

          <div className="relative z-10 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold tracking-tight sm:text-xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-rose-500/70"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span>Appreciation Count</span>
            </h3>
            <div className="h-px w-full bg-muted/60"></div>
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center flex-1 py-4">
            {loveCount.success === true ? (
              <>
                <p
                  className="py-4 text-4xl font-bold text-rose-500 sm:py-6 sm:text-5xl"
                  id="love-count"
                >
                  {loveCount.count}
                </p>
                <LoveButtonComponent />
              </>
            ) : (
              <p className="text-base font-medium text-muted-foreground sm:text-lg">
                Failed to fetch appreciation count
              </p>
            )}
          </div>
        </div>
      </div>

      {/* About GitHub Stats */}
      <section className="mb-4 mt-10">
        <h2 className="mb-2 text-2xl font-semibold tracking-tight">GitHub Stats</h2>
        <p className="text-base text-muted-foreground">
          Profile activity and repository information.
        </p>
      </section>

      {/* GitHub Graphs */}
      <div className="mb-8 flex w-full items-center justify-center overflow-hidden rounded-xl border border-border/60 p-3 sm:p-4">
        <GitHubGraphs />
      </div>

      <div className="mb-8">
        <div className="grid grid-cols-1 gap-4 card-container md:grid-cols-3">
          {githubStatCards.map((card, index) => (
            <StatCard
              key={index}
              title={card.title}
              value={card.value ?? 'Limit Reached'}
              className={card.className || ''}
            />
          ))}
        </div>
      </div>

      <Pager
        prevHref="/contact"
        nextHref="/"
        prevTitle="Contact"
        nextTitle="Home"
      />
    </>
  );
};

export default Stats;
