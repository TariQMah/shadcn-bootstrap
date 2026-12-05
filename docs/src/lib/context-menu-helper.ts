// Opens a Context Menu at the pointer in plain HTML. Bootstrap's menu can't open at pointer
// coordinates from markup, so each .context-menu holds a hidden 0x0 toggle
// (.context-menu-anchor) that this moves to the pointer and clicks. The React, Vue and
// Angular ContextMenuTrigger do the same themselves. It's the snippet the Context Menu page
// tells plain-HTML users to add; the docs load it so the examples and previews work.
// Self-contained (no imports, no outer references): frameDoc() embeds it with toString().
export function installContextMenuHelper(doc: Document): void {
  doc.addEventListener("contextmenu", (event) => {
    const target = event.target as Element | null;
    const trigger = target?.closest(".context-menu-trigger:not([data-disabled])");
    const anchor = trigger?.closest(".context-menu")?.querySelector<HTMLElement>(":scope > .context-menu-anchor");
    if (!anchor) return;
    event.preventDefault();
    anchor.style.left = anchor.style.top = "0px";
    const origin = anchor.getBoundingClientRect(); // corrects for transformed ancestors
    anchor.style.left = `${event.clientX - origin.left}px`;
    anchor.style.top = `${event.clientY - origin.top}px`;
    if (anchor.getAttribute("aria-expanded") === "true") anchor.click(); // close, then reopen at the new point
    anchor.click();
  });
}
