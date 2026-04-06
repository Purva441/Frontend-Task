function IconWrapper({ children, className = "" }) {
  return (
    <span
      className={`flex h-4 w-4 items-center justify-center text-current ${className}`}
    >
      {children}
    </span>
  );
}

export function AppLogo() {
  return (
    <div className="flex items-center gap-2 text-white">
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current text-brandPrimary">
          <path d="M10.3 4.2a3.5 3.5 0 0 1 4.95 0l4.55 4.55a3.5 3.5 0 1 1-4.95 4.95l-3.58-3.58a2.1 2.1 0 1 0-2.97 2.97l1.56 1.56a3.5 3.5 0 0 1-4.95 4.95L3.8 18.5a3.5 3.5 0 1 1 4.95-4.95l1.48 1.47a1 1 0 1 0 1.42-1.41l-3.58-3.58a3.5 3.5 0 0 1 0-4.83l2.23-1z" />
        </svg>
      </div>
    </div>
  );
}

export function SidebarIcon({ type }) {
  const icons = {
    agents: (
      <path
        d="M7 4.5h10a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 17 17.5H7A1.5 1.5 0 0 1 5.5 16V6A1.5 1.5 0 0 1 7 4.5Zm0 0v-1m10 1v-1m-7 7h4m-6-3h8m-8 6h2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    models: (
      <path
        d="M6.5 7.5 12 4.8l5.5 2.7L12 10.2 6.5 7.5Zm0 4.5L12 14.7l5.5-2.7M6.5 12v4.5L12 19.2l5.5-2.7V12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    library: (
      <path
        d="M6 5.5h4v13H6Zm8 0h4v13h-4ZM10 7.5h4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    published: (
      <path
        d="M7 7.5h10M9 5.5v4m6-4v4M6.5 17.5h11a1 1 0 0 0 1-1v-7h-13v7a1 1 0 0 0 1 1Zm3-4h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    machines: (
      <path
        d="M7 5.5h10a1.5 1.5 0 0 1 1.5 1.5v6A1.5 1.5 0 0 1 17 14.5H7A1.5 1.5 0 0 1 5.5 13V7A1.5 1.5 0 0 1 7 5.5Zm3 11h4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    queues: (
      <path
        d="M6.5 7h11m-11 5h11m-11 5h11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
    triggers: (
      <path
        d="m10 4.8-3.4 6H11l-1 8.4 5.4-8.9H11l1-5.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    jobs: (
      <path
        d="M7 6h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 0V4.5h10V6m-6 4h2m-6 4h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    executions: (
      <path
        d="M7 6h10a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm3 3 4 3-4 3V9Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    vault: (
      <path
        d="M12 19.2s5.5-2.9 5.5-8.2V6.8L12 4.8 6.5 6.8V11c0 5.3 5.5 8.2 5.5 8.2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    knowledge: (
      <path
        d="M7 5.5h8.2a2.3 2.3 0 0 1 2.3 2.3V18l-2.6-1.7L12 18l-2.9-1.7L6.5 18V7.8A2.3 2.3 0 0 1 8.8 5.5Zm2.5 4.2h5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    keyStore: (
      <path
        d="M6.5 5.5v13m5-13v13m5-13v13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
    tenant: (
      <path
        d="M5.5 8.5 12 5l6.5 3.5V17a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V8.5Zm4 3h5m-5 3h3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    integrations: (
      <path
        d="M9 7.5a2.5 2.5 0 1 0 0 5m6-5a2.5 2.5 0 1 1 0 5m-4.5-1h3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
    configurations: (
      <path
        d="M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6Zm0-4v2m0 9.6v2M6.5 12h2m7 0h2m-8.6-4.1 1.4 1.4m4.4 4.4 1.4 1.4m0-7.2-1.4 1.4m-4.4 4.4-1.4 1.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
  };

  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4">
        {icons[type]}
      </svg>
    </IconWrapper>
  );
}

export function SearchIcon() {
  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="m16 16 4 4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </IconWrapper>
  );
}

export function BellIcon() {
  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="M9 18h6m-7-2h8l-1-1.6V11a4 4 0 1 0-8 0v3.4L8 16Zm3 2a1 1 0 0 0 2 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </IconWrapper>
  );
}

export function MoreIcon() {
  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <circle cx="12" cy="5.5" r="1.6" />
        <circle cx="12" cy="12" r="1.6" />
        <circle cx="12" cy="18.5" r="1.6" />
      </svg>
    </IconWrapper>
  );
}

export function PlusIcon() {
  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="M12 5v14M5 12h14"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </IconWrapper>
  );
}

export function ChevronDownIcon() {
  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d="m8 10 4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </IconWrapper>
  );
}

export function ArrowIcon({ direction = "left" }) {
  const path =
    direction === "left"
      ? "m14.5 7.5-5 4.5 5 4.5"
      : "m9.5 7.5 5 4.5-5 4.5";

  return (
    <IconWrapper>
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
        <path
          d={path}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </IconWrapper>
  );
}
