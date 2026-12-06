import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="gold-text font-serif text-8xl">404</p>
        <h1 className="mt-4 font-serif text-4xl">This page is not on the agenda.</h1>
        <p className="mt-3 text-ivory/70">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-gold px-7 py-3 font-medium text-ink hover:bg-ivory">Back to NEXORA</Link>
      </div>
    </main>
  );
}
