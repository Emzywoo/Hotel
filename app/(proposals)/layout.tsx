import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource-variable/manrope";
import type { ReactNode } from "react";

export default function ProposalRoot({ children }: { children: ReactNode }) {
  return <html lang="en-NG"><body style={{ margin: 0 }}>{children}</body></html>;
}
