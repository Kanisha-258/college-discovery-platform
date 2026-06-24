import { redirect } from "next/navigation";

/**
 * Root page — immediately redirects to /colleges.
 * This is the canonical entry point for the app.
 */
export default function RootPage() {
  redirect("/colleges");
}
