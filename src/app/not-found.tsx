import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-24">
      <h1 className="font-serif text-4xl font-semibold">Page not found</h1>
      <Link href="/" className="mt-4 inline-block text-forest hover:underline">
        Back to the home page
      </Link>
    </div>
  );
}
