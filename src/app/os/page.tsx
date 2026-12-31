export const metadata = { robots: { index: false, follow: false } };

import { Desktop } from "@/components/os/Desktop";

/** The retro desktop-OS homepage, kept at /os while the editorial site is at /. */
export default function OsPage() {
  return <Desktop />;
}
