// CirclePageSkeleton.jsx
export default function CirclePageSkeleton() {
  return (
    <div className="h-full flex flex-col md:p-6 animate-pulse">

      {/* ================= TOP SECTION ================= */}
      <div className="space-y-6 shrink-0">

        {/* Stats Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow-sm space-y-3"
            >
              <div className="h-3 w-1/3 bg-gray-200 rounded" />
              <div className="h-6 w-1/2 bg-gray-200 rounded" />
            </div>
          ))}
        </div>

        {/* Filters Skeleton */}
        <div className="bg-white p-4 rounded-xl shadow-sm flex flex-wrap gap-4 items-center justify-between">

          <div className="flex gap-4">
            <div className="h-10 w-32 bg-gray-200 rounded-lg" />
            <div className="h-10 w-40 bg-gray-200 rounded-lg" />
          </div>

          <div className="h-10 w-40 bg-gray-200 rounded-lg" />
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="flex-1 mt-6 overflow-hidden">

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto pr-2">

          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white p-4 rounded-xl shadow-sm relative space-y-3"
            >
              {/* Status badge */}
              <div className="absolute top-3 left-3 h-5 w-16 bg-gray-200 rounded-full" />

              {/* Type badge */}
              <div className="absolute top-3 right-3 h-5 w-20 bg-gray-200 rounded-full" />

              {/* Title */}
              <div className="mt-8 h-4 w-3/4 bg-gray-200 rounded" />

              {/* Date */}
              <div className="h-3 w-1/2 bg-gray-200 rounded" />

              {/* Details */}
              <div className="space-y-2 pt-2">
                <div className="h-3 w-2/3 bg-gray-200 rounded" />
                <div className="h-3 w-1/2 bg-gray-200 rounded" />
                <div className="h-3 w-1/3 bg-gray-200 rounded" />
              </div>

              {/* Button */}
              <div className="pt-4">
                <div className="h-8 w-full bg-gray-200 rounded-lg" />
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
