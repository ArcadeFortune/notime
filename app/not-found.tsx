import Page from "@/components/page";
import Link from "next/link";
import { ReactNode } from "react";

interface NotFoundProps {
  children?: ReactNode;
}

export default function NotFound({ children }: NotFoundProps) {
  return (
    <Page title="Not Found">
      <p>The page you were looking for could not be found.</p>
      <Link href="/">Return to home</Link>
    </Page>
  );
}
