export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loader" />
      <p>Loading your finance workspace...</p>
    </div>
  );
}
