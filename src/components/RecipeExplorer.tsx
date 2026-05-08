import { useRef, useState } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import AccessMatrix, { type AccessMatrixData } from "./AccessMatrix";
import CaveatBlock from "./CaveatBlock";

/* ---------- types ---------- */

type Audience = { owners: boolean; managers: boolean; members: boolean; org: boolean; external: boolean };
type ManageAudience = Omit<Audience, "external">;

export type Recipe = {
  id: string;
  name: string;
  category: "public" | "internal" | "dev" | "external";
  summary: string;
  whenToUse: string;
  access: {
    contactOwners: Audience;
    viewConvos: Audience;
    post: Audience;
    viewMembers: Audience;
    manageMembers: ManageAudience;
  };
  joinPolicy: "ask" | "open" | "invite";
  allowExternal: boolean;
  caveat?: string;
  notes?: string;
};

/* ---------- labels ---------- */

const CATEGORY_LABEL = {
  public: "public",
  internal: "internal",
  dev: "dev team",
  external: "external",
} as const;

const CATEGORY_LABEL_FULL = {
  public: "Public",
  internal: "Internal",
  dev: "Dev team",
  external: "External",
} as const;

const JOIN_LABEL_SHORT = {
  ask: "Ask to join",
  open: "Open to org",
  invite: "Invite only",
} as const;

const CAT_DOT: Record<Recipe["category"], string> = {
  public: "bg-olive",
  internal: "bg-indigo",
  dev: "bg-accent",
  external: "bg-ink",
};

const CAT_BAR: Record<Recipe["category"], string> = {
  public: "shadow-[inset_3px_0_0_var(--color-olive)]",
  internal: "shadow-[inset_3px_0_0_var(--color-indigo)]",
  dev: "shadow-[inset_3px_0_0_var(--color-accent)]",
  external: "shadow-[inset_3px_0_0_var(--color-ink)]",
};

/* ---------- card ---------- */

const cardEntry: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] } },
};

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

interface CardProps {
  recipe: Recipe;
  number: string;
  isActive: boolean;
  onSelect: () => void;
}

function Card({ recipe: r, number, isActive, onSelect }: CardProps) {
  return (
    <motion.li
      variants={cardEntry}
      className="border-r border-b border-rule relative bg-[linear-gradient(180deg,rgba(255,255,255,0.45),rgba(255,255,255,0))] transition-colors duration-200 hover:bg-[linear-gradient(180deg,rgba(255,255,255,0.85),rgba(255,255,255,0.4))]"
    >
      {isActive && (
        <motion.span
          layoutId="active-card-indicator"
          className="absolute inset-0 pointer-events-none border-2 border-accent"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <motion.button
        type="button"
        onClick={onSelect}
        whileHover={{ y: -2 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="block w-full text-left flex flex-col h-full p-[22px_22px_18px] min-h-[220px] group cursor-pointer"
      >
        <header className="flex justify-between items-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faded mb-3.5 gap-2.5">
          <span className="text-accent">{number}</span>
          <span className="flex items-center">
            <span className={`inline-block w-2 h-2 rounded-full mr-2 ${CAT_DOT[r.category]}`} />
            {CATEGORY_LABEL[r.category]}
          </span>
          {r.caveat && (
            <span
              title="Has a caveat — read before adopting"
              className="font-display italic text-[18px] leading-none text-accent fraunces-wonk normal-case tracking-normal cursor-help"
              aria-label="caveat"
            >
              ✱
            </span>
          )}
        </header>

        <h3 className="font-display font-normal text-[22px] leading-[1.1] -tracking-[0.01em] m-0 mb-2 fraunces-soft-mid">
          {r.name}
        </h3>
        <p className="text-[14.5px] leading-[1.5] text-ink-soft m-0 mb-[18px] flex-1 font-display fraunces-soft-mid">
          {r.summary}
        </p>

        <footer className="flex items-center gap-4 pt-3 border-t border-dashed border-rule font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faded">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            {JOIN_LABEL_SHORT[r.joinPolicy]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className={`w-1.5 h-1.5 rounded-full inline-block ${
                r.allowExternal ? "bg-olive" : "bg-ink-faded/60"
              }`}
            />
            {r.allowExternal ? "external ok" : "internal only"}
          </span>
          <span className="ml-auto font-display text-[16px] text-accent transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:-translate-y-1">
            {isActive ? "●" : "↗"}
          </span>
        </footer>
      </motion.button>
    </motion.li>
  );
}

/* ---------- spotlight ---------- */

function Spotlight({ recipe: r }: { recipe: Recipe }) {
  const matrixData: AccessMatrixData = {
    access: r.access,
    joinPolicy: r.joinPolicy,
    allowExternal: r.allowExternal,
  };

  return (
    <motion.article
      key={r.id}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
      className="pt-2"
    >
      <header className="mb-7 max-w-[880px]">
        <div className="flex gap-3 items-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faded mb-[18px]">
          <span
            className={`text-ink py-1 px-2.5 border border-rule-strong/60 rounded-sm bg-paper-deep ${CAT_BAR[r.category]}`}
          >
            {CATEGORY_LABEL_FULL[r.category]}
          </span>
          <span className="text-rule-strong">/</span>
          <span>recipe · {r.id}</span>
        </div>
        <h2 className="font-display font-light text-[clamp(38px,5vw,68px)] leading-[0.96] -tracking-[0.025em] m-0 mb-[18px] fraunces-display">
          {r.name}
          {r.caveat && (
            <span
              aria-hidden="true"
              className="inline-block ml-[0.18em] text-accent italic text-[0.42em] align-[0.55em] font-normal fraunces-wonk"
            >
              ✱
            </span>
          )}
        </h2>
        <p className="font-display font-light text-[19px] leading-[1.5] text-ink-soft m-0 max-w-[58ch] fraunces-soft-mid">
          {r.summary}
        </p>
      </header>

      {r.caveat && <CaveatBlock text={r.caveat} />}

      <section className="grid mt-7 grid-cols-1 border-t border-l border-rule">
        <div className="border-r border-b border-rule p-5 px-[22px] bg-[linear-gradient(180deg,rgba(255,255,255,0.4),transparent)]">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faded mb-2">When to use</div>
          <div className="text-[14.5px] leading-[1.55] text-ink">{r.whenToUse}</div>
        </div>
        {r.notes && (
          <div className="border-r border-b border-rule p-5 px-[22px] bg-[linear-gradient(180deg,rgba(255,255,255,0.4),transparent)]">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faded mb-2">Notes</div>
            <div className="text-[14.5px] leading-[1.55] text-ink-soft">{r.notes}</div>
          </div>
        )}
      </section>

      <div className="my-12 flex items-center gap-3.5">
        <hr className="flex-1 h-px bg-rule border-0" />
        <span className="font-display italic text-accent text-[18px] leading-none">❦</span>
        <hr className="flex-1 h-px bg-rule border-0" />
      </div>

      <div>
        <header className="mb-[18px]">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-faded">
            The matrix · as it appears in Admin console
          </div>
          <h3 className="font-display font-normal text-[28px] mt-2 -tracking-[0.015em] fraunces-soft-mid">
            Access settings
          </h3>
        </header>
        <div className="p-2 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.2)),var(--color-paper-deep)] border border-rule shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_28px_60px_-36px_rgba(28,22,17,0.35)]">
          <AccessMatrix data={matrixData} />
        </div>
      </div>
    </motion.article>
  );
}

/* ---------- explorer ---------- */

const cardsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export default function RecipeExplorer({
  recipes,
  initialId,
}: {
  recipes: Recipe[];
  initialId: string;
}) {
  const [activeId, setActiveId] = useState(initialId);
  const active = recipes.find((r) => r.id === activeId) ?? recipes[0];
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const handleSelect = (id: string) => {
    setActiveId(id);
    requestAnimationFrame(() => {
      spotlightRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <>
      <motion.ul
        variants={cardsContainer}
        initial="hidden"
        animate="show"
        className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-rule"
      >
        {recipes.map((r, i) => (
          <Card
            key={r.id}
            recipe={r}
            number={`R.${pad(i + 1)}`}
            isActive={r.id === activeId}
            onSelect={() => handleSelect(r.id)}
          />
        ))}
      </motion.ul>

      <div ref={spotlightRef} className="scroll-mt-8 mt-20">
        <AnimatePresence mode="wait">
          <Spotlight key={active.id} recipe={active} />
        </AnimatePresence>
      </div>
    </>
  );
}
