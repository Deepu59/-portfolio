import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from '@/components/page-header';
import { Loader2 } from 'lucide-react';

const Loading = () => {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>Loading stats...</PageHeaderHeading>
        <PageHeaderDescription>
          Getting data from various sources...
        </PageHeaderDescription>
      </PageHeader>
      <div className="mt-12 flex flex-col items-center justify-center gap-6">
        <Loader2 className="h-10 w-10 animate-spin" />
        <p className="text-sm text-muted-foreground">
          This may take a few seconds...
        </p>
      </div>
    </>
  );
};

export default Loading;
