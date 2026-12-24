import { useState } from "react";
import { Switch } from "./Shared";

// Fixed, fictional examples. No documents or client data are loaded.
export function SecurifyPreview() {
  const [view, setView] = useState("Redacted");
  const hidden = view === "Redacted";
  return (
    <div className="preview dashboard securify">
      <div className="chartPanel">
        <div className="chartTop">
          <strong>Document review</strong>
          <Switch
            items={["Original", "Redacted"]}
            current={view}
            choose={setView}
          />
        </div>
        <div
          className="sampleDocument"
          data-redacted={hidden}
          aria-live="polite"
        >
          <div className="mono">Equipment request</div>
          Please ship a replacement laptop to{" "}
          <mark>{hidden ? "[PERSON_1]" : "Sam Lee"}</mark>. Send tracking
          details to <mark>{hidden ? "[EMAIL_1]" : "sam@example.com"}</mark> or
          call <mark>{hidden ? "[PHONE_1]" : "(202) 555-0142"}</mark>.
        </div>
        <div className="chartFoot">
          <span>Fictional example</span>
          <span>{hidden ? "3 fields redacted" : "3 fields identified"}</span>
        </div>
      </div>
    </div>
  );
}

const roles: Record<string, string> = {
  Admin: "One step complete. Device configuration is with the support team.",
  Engineer: "Finish configuring the laptop and update the ticket.",
  Client: "Your laptop is being configured. Delivery is the next step.",
};

export function OnboardingPreview() {
  const [role, setRole] = useState("Engineer");
  return (
    <div className="preview dashboard msp">
      <div className="chartPanel">
        <div className="chartTop">
          <strong>Device onboarding</strong>
          <Switch items={Object.keys(roles)} current={role} choose={setRole} />
        </div>
        <ol className="sampleSteps">
          <li>
            Workspace setup <span>Complete</span>
          </li>
          <li>
            Device configuration <span>In progress</span>
          </li>
          <li>
            Delivery <span>Pending</span>
          </li>
        </ol>
        <div className="roleNote" aria-live="polite">
          {roles[role]}
        </div>
        <div className="chartFoot">
          <span>Fictional example</span>
          <span>{role} view</span>
        </div>
      </div>
    </div>
  );
}
