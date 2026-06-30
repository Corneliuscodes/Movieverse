export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="h-14 w-14 animate-spin rounded-full border-4 border-button border-t-transparent"
        role="status"
        aria-label="Loading"
      />
    </div>
  );
}
