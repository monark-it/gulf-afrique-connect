import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-3xl font-bold text-foreground">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-muted-foreground">The link may be old or mistyped.</p>
      <Link href="/" className="mt-6 font-semibold text-foreground underline underline-offset-4">
        Go to the home page
      </Link>
    </main>
  );
}
