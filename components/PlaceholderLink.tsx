"use client";

interface PlaceholderLinkProps {
  label: string;
}

export function PlaceholderLink({ label }: PlaceholderLinkProps) {
  return (
    <button
      type="button"
      onClick={(e) => e.preventDefault()}
      aria-disabled="true"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        color: "#E1C3FF", 
        background: "transparent",
        border: "none",
        padding: 0,
        margin: 0,
        cursor: "default",
        fontSize: 24, // H5 
        fontWeight: 600, // Épaisseur Semi Bold 
        lineHeight: "100%", 
        fontFamily: "inherit",
      }}
    >
      <svg
        width="24" 
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <line x1="5" y1="12" x2="19" y2="12" />
        <polyline points="12 5 19 12 12 19" />
      </svg>
      {label}
    </button>
  );
}
