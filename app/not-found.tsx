import Link from "next/link";

export default function NotFound() {
  return (
    <main className="route-status">
      <span className="number">404</span>
      <h1>Page not found</h1>
      <Link className="btn go" href="/">Back to portfolio</Link>
    </main>
  );
}
