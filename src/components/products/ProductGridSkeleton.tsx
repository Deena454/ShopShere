export default function ProductGridSkeleton() {
  return (
    <div
      aria-label="Loading products"
      aria-busy="true"
      className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3 xl:grid-cols-4"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[4/4.5] rounded-2xl bg-[#e9e7e1]" />
          <div className="mt-4 h-3 w-16 rounded bg-[#e9e7e1]" />
          <div className="mt-2 h-4 w-3/4 rounded bg-[#e9e7e1]" />
          <div className="mt-2 h-3 w-1/2 rounded bg-[#e9e7e1]" />
        </div>
      ))}
    </div>
  );
}
