export default function Skeleton({ rows = 3 }) {
  return (
    <div className="skeleton-wrap" aria-hidden="true">
      {Array.from({ length: rows }).map((_, index) => <div className="skeleton" key={index} />)}
    </div>
  );
}
