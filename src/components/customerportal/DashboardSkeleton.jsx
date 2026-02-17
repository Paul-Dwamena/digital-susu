import Skeleton from "../Skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <div className="bg-white px-8 py-4 shadow-sm flex justify-between items-center">
        <Skeleton className="h-6 w-32" />

        <div className="flex items-center gap-6">
          <Skeleton className="h-10 w-64 rounded-lg" />
          <Skeleton className="h-6 w-6 rounded-full" />
          <Skeleton className="h-6 w-6 rounded-full" />
        </div>
      </div>

      <div className="p-6 sm:p-10 space-y-8">

        {/* Welcome Section */}
        <div className="flex justify-between items-center">
          <div className="space-y-3">
            <Skeleton className="h-6 w-64" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="space-y-2 text-right">
            <Skeleton className="h-4 w-28 ml-auto" />
            <Skeleton className="h-6 w-16 ml-auto" />
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm space-y-3">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-8 w-40" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-96 rounded-lg" />
          <Skeleton className="h-10 w-32 rounded-xl" />
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex justify-between items-center">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>

        <footer className="bg-white shadow-inner py-6 px-6 mt-10 animate-pulse">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            {/* Left side */}
            <div className="h-4 w-44 bg-gray-200 rounded"></div>

            {/* Right side links */}
            <div className="flex flex-wrap gap-4">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
