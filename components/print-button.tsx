"use client"

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="meta inline-flex items-center border border-rule px-4 py-3 transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
    >
      Print / Save PDF
    </button>
  )
}
