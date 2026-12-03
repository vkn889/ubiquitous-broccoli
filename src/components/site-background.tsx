/**
 * Fixed backdrop: a faint lab-notebook grid that fades out toward the edges,
 * plus film grain over everything. Server component, no JS.
 */
export function SiteBackground() {
  return (
    <>
      <div aria-hidden="true" className="lab-grid pointer-events-none fixed inset-0 -z-10" />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[80]" />
    </>
  );
}
