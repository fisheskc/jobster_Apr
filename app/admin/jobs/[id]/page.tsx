import { getSingleJobAction } from '@/utils/actions';
import { getQueryClient } from '@/lib/queryClient';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import EditJobForm from '@/components/EditJobForm';

async function JobDetailPage({ params }: { params: Promise<{ id: string }>}) {
 
    // Await params first
  const { id } = await params;

  const queryClient = getQueryClient();

  // Prefetch data
  await queryClient.prefetchQuery({
    queryKey: ['job', id],
    queryFn: () => getSingleJobAction(id)
  });

const dehydratedState = dehydrate(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <EditJobForm jobId={id} />
    </HydrationBoundary>
  );
}
export default JobDetailPage;