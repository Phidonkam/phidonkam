import LoadingSkeleton from '../common/LoadingSkeleton';
export default function ServiceCardSkeleton(){return <div className="card overflow-hidden p-3"><LoadingSkeleton className="aspect-[4/3] w-full"/><LoadingSkeleton className="mt-4 h-5 w-3/4"/><LoadingSkeleton className="mt-2 h-4 w-1/2"/><LoadingSkeleton className="mt-4 h-11 w-full"/></div>}
