import Link from "next/link";

export default function PrivacyNote() {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground">
      We use these details to reply to you. See our{" "}
      <Link href="/privacy" target="_blank" className="underline underline-offset-2 hover:text-foreground">
        privacy policy
      </Link>
      .
    </p>
  );
}
