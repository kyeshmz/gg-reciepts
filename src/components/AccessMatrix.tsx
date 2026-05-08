import * as React from "react";
import { motion } from "motion/react";

type Audience = {
  owners: boolean;
  managers: boolean;
  members: boolean;
  org: boolean;
  external: boolean;
};
type ManageAudience = Omit<Audience, "external">;

export type AccessMatrixData = {
  access: {
    contactOwners: Audience;
    viewConvos: Audience;
    post: Audience;
    viewMembers: Audience;
    manageMembers: ManageAudience;
  };
  joinPolicy: "ask" | "open" | "invite";
  allowExternal: boolean;
};

/* ---------- icons (inline, no extra dep) ---------- */

const IconWrap: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width="22"
    height="22"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

const PersonOutline = () => (
  <IconWrap>
    <circle cx="12" cy="8" r="3.4" />
    <path d="M5 20c1.4-3.4 4.1-5 7-5s5.6 1.6 7 5" />
  </IconWrap>
);
const PersonFilled = () => (
  <IconWrap>
    <circle cx="12" cy="8" r="3.4" fill="currentColor" />
    <path d="M5 20c1.4-3.4 4.1-5 7-5s5.6 1.6 7 5" fill="currentColor" fillOpacity="0.18" />
  </IconWrap>
);
const Group = () => (
  <IconWrap>
    <circle cx="9" cy="9" r="3" />
    <circle cx="17" cy="10" r="2.4" />
    <path d="M3 19c1.2-3 3.6-4.5 6-4.5s4.8 1.5 6 4.5" />
    <path d="M14.5 19c.9-2.4 2.7-3.5 4.5-3.5" />
  </IconWrap>
);
const Building = () => (
  <IconWrap>
    <rect x="5" y="4" width="14" height="16" rx="1" />
    <path d="M9 8h2M9 12h2M9 16h2M14 8h2M14 12h2M14 16h2" />
  </IconWrap>
);
const Globe = () => (
  <IconWrap>
    <circle cx="12" cy="12" r="8" />
    <path d="M4 12h16" />
    <path d="M12 4c2.5 3 2.5 13 0 16" />
    <path d="M12 4c-2.5 3-2.5 13 0 16" />
  </IconWrap>
);
const CheckMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
);

/* ---------- table data ---------- */

const COLUMNS = [
  { key: "owners",   label: "Group\nOwners",        Icon: PersonOutline },
  { key: "managers", label: "Group\nManagers",      Icon: PersonFilled },
  { key: "members",  label: "Group\nMembers",       Icon: Group },
  { key: "org",      label: "Entire\nOrganization", Icon: Building },
  { key: "external", label: "External",             Icon: Globe },
] as const;

const ROWS: {
  key: keyof AccessMatrixData["access"];
  label: string;
  hint?: string;
  hasExternal: boolean;
}[] = [
  { key: "contactOwners", label: "Who can contact group owners", hasExternal: true },
  { key: "viewConvos",    label: "Who can view conversations",   hasExternal: true },
  { key: "post",          label: "Who can post",                 hasExternal: true },
  { key: "viewMembers",   label: "Who can view members",         hasExternal: false },
  { key: "manageMembers", label: "Who can manage members", hint: "Add, invite, approve", hasExternal: false },
];

/* ---------- cell ---------- */

function Cell({ checked, present, delay }: { checked: boolean; present: boolean; delay: number }) {
  if (!present) return <div className="w-14 h-9" />;
  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay, ease: [0.2, 0.7, 0.2, 1] }}
      whileHover={{ y: -1 }}
      className={[
        "w-14 h-9 border rounded-[3px] flex items-center justify-center transition-colors",
        checked
          ? "border-accent/40 bg-accent-soft/70 text-ink"
          : "border-rule-strong/60 bg-white/40 text-transparent",
      ].join(" ")}
    >
      <CheckMark className={checked ? "opacity-90" : "opacity-0"} />
    </motion.div>
  );
}

/* ---------- radio (custom, ring style) ---------- */

function Radio({ checked, label, sub }: { checked: boolean; label: string; sub: string }) {
  return (
    <div className="flex items-start gap-3 py-1.5">
      <div
        className={[
          "mt-0.5 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center shrink-0 transition-colors",
          checked ? "border-accent" : "border-rule-strong/60",
        ].join(" ")}
      >
        {checked && <motion.div layoutId="radio" className="w-2.5 h-2.5 rounded-full bg-accent" />}
      </div>
      <div>
        <div className="text-[14px] text-ink leading-tight">{label}</div>
        <div className="text-[12px] text-ink-faded leading-snug">{sub}</div>
      </div>
    </div>
  );
}

/* ---------- switch ---------- */

function Switch({ on }: { on: boolean }) {
  return (
    <div
      className={[
        "relative w-9 h-5 rounded-full transition-colors",
        on ? "bg-olive" : "bg-rule-strong/40",
      ].join(" ")}
    >
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
        className={[
          "absolute top-0.5 w-4 h-4 rounded-full bg-paper shadow-[0_1px_2px_rgba(0,0,0,0.25)]",
          on ? "left-[18px]" : "left-0.5",
        ].join(" ")}
      />
    </div>
  );
}

/* ---------- main component ---------- */

export default function AccessMatrix({ data }: { data: AccessMatrixData }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
      className="bg-paper border border-rule rounded-sm p-8 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_28px_60px_-36px_rgba(28,22,17,0.35)]"
    >
      {/* Matrix */}
      <div className="grid items-center gap-x-4 gap-y-3" style={{ gridTemplateColumns: "minmax(220px, 1fr) repeat(5, 56px)" }}>
        <div className="self-end pb-2">
          <div className="text-[14px] font-semibold text-ink">Access settings</div>
        </div>
        {COLUMNS.map(({ key, label, Icon }) => (
          <div key={key} className="flex flex-col items-center gap-1 pb-2 text-ink-soft">
            <Icon />
            <div className="text-[12px] leading-tight text-center whitespace-pre-line text-ink">{label}</div>
          </div>
        ))}

        {ROWS.map((row, rIdx) => {
          const rowData = data.access[row.key] as Audience;
          return (
            <React.Fragment key={row.key}>
              <div>
                <div className="text-[14px] font-medium text-ink">{row.label}</div>
                {row.hint && <div className="text-[12px] text-ink-faded">{row.hint}</div>}
              </div>
              {COLUMNS.map((col, cIdx) => {
                const present = col.key !== "external" || row.hasExternal;
                const checked = present ? Boolean(rowData[col.key as keyof Audience]) : false;
                return (
                  <Cell
                    key={col.key}
                    checked={checked}
                    present={present}
                    delay={0.18 + rIdx * 0.05 + cIdx * 0.02}
                  />
                );
              })}
            </React.Fragment>
          );
        })}
      </div>

      {/* Join policy */}
      <div className="mt-10 grid gap-x-10" style={{ gridTemplateColumns: "minmax(220px, 1fr) 2fr" }}>
        <div>
          <div className="text-[14px] font-semibold text-ink">Who can join the group</div>
          <div className="text-[12px] text-ink-faded">Choose how to add people to the group</div>
        </div>
        <div>
          <Radio
            checked={data.joinPolicy === "ask"}
            label="Anyone in the organization can ask"
            sub="People in the organization must ask and then be approved before they can join the group"
          />
          <Radio
            checked={data.joinPolicy === "open"}
            label="Anyone in the organization can join"
            sub="People in the organization can add themselves to the group directly"
          />
          <Radio
            checked={data.joinPolicy === "invite"}
            label="Only invited users"
            sub="People can join the group only if they're invited"
          />
        </div>
      </div>

      {/* External members */}
      <div className="mt-10 grid gap-x-10" style={{ gridTemplateColumns: "minmax(220px, 1fr) 2fr" }}>
        <div>
          <div className="text-[14px] font-semibold text-ink">Allow members outside your organization</div>
          <div className="text-[12px] text-ink-faded">Turn the setting ON to allow external people in the group.</div>
        </div>
        <div>
          <Switch on={data.allowExternal} />
          <div className="text-[12px] text-ink-faded mt-3 max-w-[58ch]">
            <strong className="text-ink-soft">Note:</strong> You can always add external people to groups in the
            Google Admin console, regardless of the external membership setting.
          </div>
        </div>
      </div>
    </motion.div>
  );
}
