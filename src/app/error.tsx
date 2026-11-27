"use client";

import { ActionLink } from "@/components/ui/actions";
import { StatusPanel } from "@/components/ui/status-panel";

export default function AppError({ reset }: { reset: () => void }) {
  return (
    <StatusPanel title="This page couldn’t load.">
      <p>Try loading the page again, or return to the homepage.</p>
      <div className="status-actions">
        <button className="action action--primary" type="button" onClick={reset}>Try again</button>
        <ActionLink href="/" variant="secondary">Back to home</ActionLink>
      </div>
    </StatusPanel>
  );
}
