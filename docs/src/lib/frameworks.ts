// Turns the registry's HTML examples into component usage for each framework:
//   React / Next.js  <Button variant="outline" size="sm">   (components/ui/*.tsx)
//   Vue              <Button variant="outline" size="sm">   (components/ui/*/*.vue)
//   Angular          <button sbButton variant="outline">    (ui/*.ts)
// Plain HTML projects keep the HTML as written. One HTML source per example means the
// four versions can't drift apart.

export type Framework = "react" | "vue" | "angular";

type Attr = [name: string, value: string | null];
type Node =
  | { type: "text"; value: string }
  | { type: "comment"; value: string }
  | { type: "el"; tag: string; attrs: Attr[]; children: Node[] };

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

// ---------------------------------------------------------------------------
// Parser (for the docs' own, well-formed example markup)
// ---------------------------------------------------------------------------

const TOKEN = /<!--([\s\S]*?)-->|<\/([a-zA-Z][\w-]*)\s*>|<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?)*)\s*(\/?)>|([^<]+)/g;
const ATTR = /([^\s=>/]+)(?:\s*=\s*("[^"]*"|'[^']*'))?/g;

/** Parent element of every parsed element (null at the top level), for ancestor checks. */
const PARENT = new WeakMap<object, El | null>();

function parse(html: string): Node[] {
  const root: Node[] = [];
  const stack: { tag: string; children: Node[]; el: El | null }[] = [{ tag: "#root", children: root, el: null }];
  const top = () => stack[stack.length - 1].children;
  for (const m of html.matchAll(TOKEN)) {
    const [, comment, closeTag, openTag, rawAttrs, selfClose, text] = m;
    if (comment !== undefined) top().push({ type: "comment", value: comment });
    else if (text !== undefined) top().push({ type: "text", value: text });
    else if (closeTag) {
      while (stack.length > 1 && stack[stack.length - 1].tag !== closeTag) stack.pop();
      if (stack.length > 1) stack.pop();
    } else if (openTag) {
      const attrs: Attr[] = [...(rawAttrs ?? "").matchAll(ATTR)].map((a) => [a[1], a[2] === undefined ? null : a[2].slice(1, -1)]);
      const el: Node = { type: "el", tag: openTag, attrs, children: [] };
      top().push(el);
      PARENT.set(el, stack[stack.length - 1].el);
      if (!VOID.has(openTag.toLowerCase()) && !selfClose) stack.push({ tag: openTag, children: el.children, el: el as El });
    }
  }
  return root;
}

// ---------------------------------------------------------------------------
// Mapping: Bootstrap 6 markup -> shadcn-style component
// ---------------------------------------------------------------------------

interface ComponentInfo {
  module: string;
  /** Angular: attribute directive on the native element, a custom element, or the plain element. */
  angular: { directive: string } | { element: string } | { plain: true };
  angularImport: string;
  /** Angular module, when it differs (Combobox reuses Select's Angular parts). */
  ngModule?: string;
}

const COMPONENTS: Record<string, ComponentInfo> = {
  Button: { module: "button", angular: { directive: "sbButton" }, angularImport: "SbButton" },
  Badge: { module: "badge", angular: { directive: "sbBadge" }, angularImport: "SbBadge" },
  Card: { module: "card", angular: { element: "sb-card" }, angularImport: "SbCard" },
  CardHeader: { module: "card", angular: { element: "sb-card-header" }, angularImport: "SbCardHeader" },
  CardTitle: { module: "card", angular: { element: "sb-card-title" }, angularImport: "SbCardTitle" },
  CardDescription: { module: "card", angular: { element: "sb-card-description" }, angularImport: "SbCardDescription" },
  CardAction: { module: "card", angular: { element: "sb-card-action" }, angularImport: "SbCardAction" },
  CardContent: { module: "card", angular: { element: "sb-card-content" }, angularImport: "SbCardContent" },
  CardFooter: { module: "card", angular: { element: "sb-card-footer" }, angularImport: "SbCardFooter" },
  Alert: { module: "alert", angular: { element: "sb-alert" }, angularImport: "SbAlert" },
  AlertTitle: { module: "alert", angular: { element: "sb-alert-title" }, angularImport: "SbAlertTitle" },
  AlertDescription: { module: "alert", angular: { element: "sb-alert-description" }, angularImport: "SbAlertDescription" },
  Input: { module: "input", angular: { directive: "sbInput" }, angularImport: "SbInput" },
  Label: { module: "label", angular: { directive: "sbLabel" }, angularImport: "SbLabel" },
  Checkbox: { module: "checkbox", angular: { directive: "sbCheckbox" }, angularImport: "SbCheckbox" },
  Switch: { module: "switch", angular: { element: "sb-switch" }, angularImport: "SbSwitch" },
  Textarea: { module: "textarea", angular: { directive: "sbTextarea" }, angularImport: "SbTextarea" },
  NativeSelect: { module: "native-select", angular: { directive: "sbNativeSelect" }, angularImport: "SbNativeSelect" },
  NativeSelectOption: { module: "native-select", angular: { plain: true }, angularImport: "" },
  NativeSelectOptGroup: { module: "native-select", angular: { plain: true }, angularImport: "" },
  RadioGroup: { module: "radio-group", angular: { directive: "sbRadioGroup" }, angularImport: "SbRadioGroup" },
  RadioGroupItem: { module: "radio-group", angular: { directive: "sbRadioGroupItem" }, angularImport: "SbRadioGroupItem" },
  Slider: { module: "slider", angular: { element: "sb-slider" }, angularImport: "SbSlider" },
  FieldSet: { module: "field", angular: { directive: "sbFieldSet" }, angularImport: "SbFieldSet" },
  FieldLegend: { module: "field", angular: { directive: "sbFieldLegend" }, angularImport: "SbFieldLegend" },
  FieldGroup: { module: "field", angular: { element: "sb-field-group" }, angularImport: "SbFieldGroup" },
  Field: { module: "field", angular: { element: "sb-field" }, angularImport: "SbField" },
  FieldContent: { module: "field", angular: { element: "sb-field-content" }, angularImport: "SbFieldContent" },
  FieldLabel: { module: "field", angular: { directive: "sbFieldLabel" }, angularImport: "SbFieldLabel" },
  FieldTitle: { module: "field", angular: { element: "sb-field-title" }, angularImport: "SbFieldTitle" },
  FieldDescription: { module: "field", angular: { element: "sb-field-description" }, angularImport: "SbFieldDescription" },
  FieldSeparator: { module: "field", angular: { element: "sb-field-separator" }, angularImport: "SbFieldSeparator" },
  FieldError: { module: "field", angular: { element: "sb-field-error" }, angularImport: "SbFieldError" },
  InputGroup: { module: "input-group", angular: { element: "sb-input-group" }, angularImport: "SbInputGroup" },
  InputGroupAddon: { module: "input-group", angular: { element: "sb-input-group-addon" }, angularImport: "SbInputGroupAddon" },
  Toggle: { module: "toggle", angular: { directive: "sbToggle" }, angularImport: "SbToggle" },
  ToggleGroup: { module: "toggle-group", angular: { element: "sb-toggle-group" }, angularImport: "SbToggleGroup" },
  ToggleGroupItem: { module: "toggle-group", angular: { directive: "sbToggleGroupItem" }, angularImport: "SbToggleGroupItem" },
  ButtonGroup: { module: "button-group", angular: { element: "sb-button-group" }, angularImport: "SbButtonGroup" },
  ButtonGroupSeparator: { module: "button-group", angular: { element: "sb-button-group-separator" }, angularImport: "SbButtonGroupSeparator" },
  ButtonGroupText: { module: "button-group", angular: { element: "sb-button-group-text" }, angularImport: "SbButtonGroupText" },
};

// Declarative rules for parts that map one class to one component (most of them).
// A rule matches an element by class (plus tag / direct parent class when given); `props`
// turns extra classes into props, `attrProps` turns attributes into string props, and `drop`
// lists attributes the component renders itself (role, aria-*, data-bs-*), so usage omits them.
interface Rule {
  comp: string;
  module: string;
  /** Class that identifies the part (omit to match by `tag` + `inside` alone). */
  cls?: string;
  /** Other classes the element must also have. */
  all?: string[];
  tag?: string;
  /** Direct parent must have this class. */
  within?: string;
  /** Some ancestor must have this class. */
  inside?: string;
  angular: ComponentInfo["angular"];
  /** Extra classes the component adds itself. */
  consume?: string[];
  /** class -> [prop, value], e.g. "avatar-lg": ["size", "lg"]. */
  props?: Record<string, [string, string]>;
  /** class -> boolean prop, e.g. "active": "isActive". */
  bools?: Record<string, string>;
  /** attribute -> prop name, e.g. "data-side": "side". */
  attrProps?: Record<string, string>;
  /** attribute -> boolean prop (present and not "false"), e.g. "data-invalid": "invalid". */
  attrBools?: Record<string, string>;
  /** Attributes the component renders itself. */
  drop?: string[];
  /** Dropped attributes that Angular's directive doesn't render, so its usage keeps them (type="button"). */
  ngKeep?: string[];
  /** The component renders the children itself (icons, hidden labels). */
  noChildren?: boolean;
  /** Tags the component doesn't render natively: React wraps with asChild, Vue uses `as`. */
  asChildTags?: string[];
  /** Angular directive used on those tags (when the component is an element, e.g. `a[sbItem]`). */
  ngDirective?: string;
}

const el_ = (element: string) => ({ element });
const dir_ = (directive: string) => ({ directive });

const RULES: Rule[] = [
  // Breadcrumb (the class-less <nav> is matched in map())
  { comp: "BreadcrumbList", module: "breadcrumb", cls: "breadcrumb", tag: "ol", angular: dir_("sbBreadcrumbList") },
  { comp: "BreadcrumbItem", module: "breadcrumb", cls: "breadcrumb-item", tag: "li", angular: dir_("sbBreadcrumbItem") },
  { comp: "BreadcrumbPage", module: "breadcrumb", cls: "breadcrumb-link", all: ["active"], angular: dir_("sbBreadcrumbPage"), drop: ["role", "aria-disabled", "aria-current"] },
  { comp: "BreadcrumbLink", module: "breadcrumb", cls: "breadcrumb-link", angular: dir_("sbBreadcrumbLink"), asChildTags: ["button", "span"] },
  { comp: "BreadcrumbSeparator", module: "breadcrumb", cls: "breadcrumb-divider", angular: dir_("sbBreadcrumbSeparator"), drop: ["role", "aria-hidden"] },
  { comp: "BreadcrumbEllipsis", module: "breadcrumb", cls: "breadcrumb-ellipsis", angular: dir_("sbBreadcrumbEllipsis"), drop: ["role", "aria-hidden"], noChildren: true },
  // Pagination (page links are matched in map(): they derive props from button classes)
  { comp: "Pagination", module: "pagination", cls: "pagination-nav", tag: "nav", angular: dir_("sbPagination"), drop: ["role", "aria-label"] },
  { comp: "PaginationContent", module: "pagination", cls: "pagination", tag: "ul", angular: dir_("sbPaginationContent") },
  { comp: "PaginationItem", module: "pagination", cls: "page-item", tag: "li", angular: dir_("sbPaginationItem") },
  { comp: "PaginationPrevious", module: "pagination", cls: "pagination-previous", angular: dir_("sbPaginationPrevious"), consume: ["btn", "btn-text"], drop: ["aria-label"], noChildren: true },
  { comp: "PaginationNext", module: "pagination", cls: "pagination-next", angular: dir_("sbPaginationNext"), consume: ["btn", "btn-text"], drop: ["aria-label"], noChildren: true },
  { comp: "PaginationEllipsis", module: "pagination", cls: "pagination-ellipsis", angular: dir_("sbPaginationEllipsis"), drop: ["aria-hidden"], noChildren: true },
  // Table (the .table-container wrapper is matched in map(); sections carry no classes)
  { comp: "TableHeader", module: "table", tag: "thead", inside: "table", angular: dir_("sbTableHeader") },
  { comp: "TableBody", module: "table", tag: "tbody", inside: "table", angular: dir_("sbTableBody") },
  { comp: "TableFooter", module: "table", tag: "tfoot", inside: "table", angular: dir_("sbTableFooter") },
  { comp: "TableRow", module: "table", tag: "tr", inside: "table", angular: dir_("sbTableRow") },
  { comp: "TableHead", module: "table", tag: "th", inside: "table", angular: dir_("sbTableHead") },
  // DataTableEmpty before TableCell: both match <td> inside a table.
  { comp: "DataTableEmpty", module: "data-table", cls: "data-table-empty", tag: "td", angular: dir_("sbDataTableEmpty") },
  { comp: "TableCell", module: "table", tag: "td", inside: "table", angular: dir_("sbTableCell") },
  { comp: "TableCaption", module: "table", tag: "caption", inside: "table", angular: dir_("sbTableCaption") },
  // Dialog, Alert Dialog, Sheet, Drawer parts (Alert Dialog / Sheet first: they reuse dialog / drawer classes)
  { comp: "AlertDialogHeader", module: "alert-dialog", cls: "dialog-header", inside: "alert-dialog", angular: el_("sb-alert-dialog-header") },
  { comp: "AlertDialogFooter", module: "alert-dialog", cls: "dialog-footer", inside: "alert-dialog", angular: el_("sb-alert-dialog-footer") },
  { comp: "AlertDialogTitle", module: "alert-dialog", cls: "dialog-title", inside: "alert-dialog", angular: dir_("sbAlertDialogTitle"), drop: ["id"] },
  { comp: "AlertDialogDescription", module: "alert-dialog", cls: "dialog-description", inside: "alert-dialog", angular: dir_("sbAlertDialogDescription"), drop: ["id"] },
  { comp: "DialogHeader", module: "dialog", cls: "dialog-header", inside: "dialog", angular: el_("sb-dialog-header") },
  { comp: "DialogFooter", module: "dialog", cls: "dialog-footer", inside: "dialog", angular: el_("sb-dialog-footer") },
  { comp: "DialogTitle", module: "dialog", cls: "dialog-title", inside: "dialog", angular: dir_("sbDialogTitle"), drop: ["id"] },
  { comp: "DialogDescription", module: "dialog", cls: "dialog-description", inside: "dialog", angular: dir_("sbDialogDescription"), drop: ["id"] },
  { comp: "SheetHeader", module: "sheet", cls: "drawer-header", inside: "sheet", angular: el_("sb-sheet-header") },
  { comp: "SheetFooter", module: "sheet", cls: "drawer-footer", inside: "sheet", angular: el_("sb-sheet-footer") },
  { comp: "SheetTitle", module: "sheet", cls: "drawer-title", inside: "sheet", angular: dir_("sbSheetTitle"), drop: ["id"] },
  { comp: "SheetDescription", module: "sheet", cls: "drawer-description", inside: "sheet", angular: dir_("sbSheetDescription"), drop: ["id"] },
  { comp: "DrawerHeader", module: "drawer", cls: "drawer-header", inside: "drawer", angular: el_("sb-drawer-header") },
  { comp: "DrawerFooter", module: "drawer", cls: "drawer-footer", inside: "drawer", angular: el_("sb-drawer-footer") },
  { comp: "DrawerTitle", module: "drawer", cls: "drawer-title", inside: "drawer", angular: dir_("sbDrawerTitle"), drop: ["id"] },
  { comp: "DrawerDescription", module: "drawer", cls: "drawer-description", inside: "drawer", angular: dir_("sbDrawerDescription"), drop: ["id"] },
  { comp: "AlertDialogMedia", module: "alert-dialog", cls: "alert-dialog-media", inside: "alert-dialog", angular: el_("sb-alert-dialog-media") },
  // Avatar
  { comp: "Avatar", module: "avatar", cls: "avatar", angular: el_("sb-avatar"), props: { "avatar-sm": ["size", "sm"], "avatar-lg": ["size", "lg"] } },
  { comp: "AvatarImage", module: "avatar", cls: "avatar-img", tag: "img", angular: dir_("sbAvatarImage") },
  { comp: "AvatarFallback", module: "avatar", cls: "avatar-fallback", angular: el_("sb-avatar-fallback") },
  { comp: "AvatarBadge", module: "avatar", cls: "avatar-status", angular: el_("sb-avatar-badge") },
  { comp: "AvatarGroup", module: "avatar", cls: "avatar-stack", angular: el_("sb-avatar-group") },
  { comp: "AvatarGroupCount", module: "avatar", cls: "avatar-group-count", angular: el_("sb-avatar-group-count") },
  // Kbd
  { comp: "Kbd", module: "kbd", cls: "kbd", tag: "kbd", angular: dir_("sbKbd") },
  { comp: "KbdGroup", module: "kbd", cls: "kbd-group", tag: "kbd", angular: dir_("sbKbdGroup") },
  // Skeleton
  { comp: "Skeleton", module: "skeleton", cls: "skeleton", angular: el_("sb-skeleton") },
  // Spinner: the icon is built in.
  { comp: "Spinner", module: "spinner", cls: "spinner", tag: "svg", angular: dir_("sbSpinner"), consume: ["spinner-rotate"], noChildren: true,
    drop: ["xmlns", "viewBox", "fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin", "role", "aria-label", "aria-hidden"] },
  // Item
  { comp: "Item", module: "item", cls: "item", angular: el_("sb-item"), asChildTags: ["a"], ngDirective: "sbItem", drop: ["role"],
    props: { "item-outline": ["variant", "outline"], "item-muted": ["variant", "muted"], "item-sm": ["size", "sm"] } },
  { comp: "ItemGroup", module: "item", cls: "item-group", angular: el_("sb-item-group"), drop: ["role"] },
  { comp: "ItemSeparator", module: "item", cls: "item-separator", tag: "hr", angular: dir_("sbItemSeparator"), drop: ["aria-hidden"] },
  { comp: "ItemMedia", module: "item", cls: "item-media", angular: el_("sb-item-media"), props: { "item-media-icon": ["variant", "icon"], "item-media-image": ["variant", "image"] } },
  { comp: "ItemContent", module: "item", cls: "item-content", angular: el_("sb-item-content") },
  { comp: "ItemTitle", module: "item", cls: "item-title", angular: el_("sb-item-title") },
  { comp: "ItemDescription", module: "item", cls: "item-description", tag: "p", angular: dir_("sbItemDescription") },
  { comp: "ItemActions", module: "item", cls: "item-actions", angular: el_("sb-item-actions") },
  { comp: "ItemHeader", module: "item", cls: "item-header", angular: el_("sb-item-header") },
  { comp: "ItemFooter", module: "item", cls: "item-footer", angular: el_("sb-item-footer") },
  // Empty
  { comp: "Empty", module: "empty", cls: "empty", angular: el_("sb-empty") },
  { comp: "EmptyHeader", module: "empty", cls: "empty-header", angular: el_("sb-empty-header") },
  { comp: "EmptyMedia", module: "empty", cls: "empty-media", angular: el_("sb-empty-media"), props: { "empty-media-icon": ["variant", "icon"] } },
  { comp: "EmptyTitle", module: "empty", cls: "empty-title", angular: el_("sb-empty-title") },
  { comp: "EmptyDescription", module: "empty", cls: "empty-description", angular: el_("sb-empty-description") },
  { comp: "EmptyContent", module: "empty", cls: "empty-content", angular: el_("sb-empty-content") },
  // Message Scroller before Scroll Area: roots often also carry .scroll-area.
  { comp: "MessageScroller", module: "message-scroller", cls: "message-scroller", angular: el_("sb-message-scroller"),
    consume: ["scroll-area"], drop: ["role", "aria-label", "tabindex"] },
  { comp: "MessageScrollerContent", module: "message-scroller", cls: "message-scroller-content", angular: el_("sb-message-scroller-content"),
    drop: ["role", "aria-relevant"] },
  // Scroll Area (focusable by default)
  { comp: "ScrollArea", module: "scroll-area", cls: "scroll-area", angular: el_("sb-scroll-area"), drop: ["tabindex"] },
  { comp: "ScrollBar", module: "scroll-area", cls: "scroll-area-scrollbar", angular: el_("sb-scroll-bar"), attrProps: { "data-orientation": "orientation" }, noChildren: true },
  // Code Block (the content <pre>, lines' container and copy button are matched in map())
  { comp: "CodeBlock", module: "code-block", cls: "code-block", angular: el_("sb-code-block"),
    props: { "code-block-destructive": ["variant", "destructive"], "code-block-sm": ["size", "sm"] } },
  { comp: "CodeBlockHeader", module: "code-block", cls: "code-block-header", angular: el_("sb-code-block-header") },
  { comp: "CodeBlockTitle", module: "code-block", cls: "code-block-title", angular: el_("sb-code-block-title") },
  { comp: "CodeBlockActions", module: "code-block", cls: "code-block-actions", angular: el_("sb-code-block-actions") },
  { comp: "CodeBlockFooter", module: "code-block", cls: "code-block-footer", angular: el_("sb-code-block-footer") },
  { comp: "CodeBlockLine", module: "code-block", cls: "code-block-line", tag: "span", angular: dir_("sbCodeBlockLine"),
    props: { "code-block-line-highlighted": ["variant", "highlighted"], "code-block-line-added": ["variant", "added"], "code-block-line-removed": ["variant", "removed"] } },
  // Typography (plain elements inside .prose stay plain)
  { comp: "Typography", module: "typography", cls: "prose", angular: dir_("sbTypography"), asChildTags: ["article", "section"] },
  { comp: "TypographyLead", module: "typography", cls: "lead", tag: "p", angular: dir_("sbTypographyLead") },
  { comp: "TypographyLarge", module: "typography", cls: "text-large", tag: "div", angular: dir_("sbTypographyLarge") },
  { comp: "TypographySmall", module: "typography", cls: "text-small", tag: "small", angular: dir_("sbTypographySmall") },
  { comp: "TypographyMuted", module: "typography", cls: "text-muted", tag: "p", angular: dir_("sbTypographyMuted") },
  // Direction
  { comp: "DirectionProvider", module: "direction", cls: "direction", angular: el_("sb-direction-provider"), attrProps: { dir: "dir" } },
  // Accordion (root, items and triggers are matched in map(): values and open state are generated)
  { comp: "AccordionContent", module: "accordion", cls: "accordion-body", angular: dir_("sbAccordionContent") },
  // Collapsible (the root is matched in map(); the trigger composes with Button)
  { comp: "CollapsibleContent", module: "collapsible", cls: "collapse", inside: "collapsible", angular: dir_("sbCollapsibleContent"), consume: ["show"], drop: ["id"] },
  // Carousel (the root is matched in map(): its options come from data attributes)
  { comp: "CarouselContent", module: "carousel", cls: "carousel-inner", angular: el_("sb-carousel-content") },
  { comp: "CarouselItem", module: "carousel", cls: "carousel-item", angular: el_("sb-carousel-item"), consume: ["active"], drop: ["role", "aria-roledescription", "aria-label"] },
  { comp: "CarouselPrevious", module: "carousel", cls: "carousel-previous", tag: "button", angular: dir_("sbCarouselPrevious"), noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm"], drop: ["type", "data-bs-target", "data-bs-slide", "disabled"] },
  { comp: "CarouselNext", module: "carousel", cls: "carousel-next", tag: "button", angular: dir_("sbCarouselNext"), noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm"], drop: ["type", "data-bs-target", "data-bs-slide", "disabled"] },
  { comp: "CarouselPlayPause", module: "carousel", cls: "carousel-play-pause", tag: "button", angular: dir_("sbCarouselPlayPause"), noChildren: true,
    consume: ["btn", "btn-outline", "btn-icon", "btn-sm", "carousel-control-play-pause", "paused"], drop: ["type", "data-bs-target", "data-bs-play-label", "data-bs-pause-label", "aria-label"] },
  // Navigation Menu (the trigger and links are matched in map())
  { comp: "NavigationMenu", module: "navigation-menu", cls: "navigation-menu", tag: "nav", angular: dir_("sbNavigationMenu") },
  { comp: "NavigationMenuList", module: "navigation-menu", cls: "navigation-menu-list", tag: "ul", angular: dir_("sbNavigationMenuList"), consume: ["nav"] },
  { comp: "NavigationMenuItem", module: "navigation-menu", cls: "navigation-menu-item", tag: "li", angular: dir_("sbNavigationMenuItem"), consume: ["nav-item"] },
  { comp: "NavigationMenuContent", module: "navigation-menu", cls: "navigation-menu-content", angular: el_("sb-navigation-menu-content"), consume: ["menu"] },
  // Popover / Hover Card parts (contents are matched in map(): side, align and offset)
  { comp: "PopoverHeader", module: "popover", cls: "popover-header", angular: el_("sb-popover-header") },
  { comp: "PopoverTitle", module: "popover", cls: "popover-title", angular: el_("sb-popover-title") },
  { comp: "PopoverDescription", module: "popover", cls: "popover-description", angular: el_("sb-popover-description") },
  // Toast (the container and toasts are matched in map())
  { comp: "ToastTitle", module: "toast", cls: "toast-title", angular: el_("sb-toast-title") },
  { comp: "ToastDescription", module: "toast", cls: "toast-description", angular: el_("sb-toast-description") },
  { comp: "ToastAction", module: "toast", cls: "toast-action", tag: "button", angular: dir_("sbToastAction"),
    consume: ["btn", "btn-solid", "theme-primary", "btn-sm"], drop: ["type", "data-bs-dismiss"] },
  { comp: "ToastClose", module: "toast", cls: "toast-close", tag: "button", angular: dir_("sbToastClose"), noChildren: true, drop: ["type", "data-bs-dismiss", "aria-label"] },
  // Tabs (the root and triggers are matched in map())
  { comp: "TabsList", module: "tabs", cls: "tabs-list", angular: el_("sb-tabs-list"), consume: ["nav"], props: { "tabs-list-line": ["variant", "line"] }, drop: ["role", "aria-orientation"] },
  { comp: "TabsContent", module: "tabs", cls: "tab-pane", angular: el_("sb-tabs-content"), consume: ["active", "show", "fade"], attrProps: { "data-value": "value" },
    drop: ["id", "role", "aria-labelledby", "tabindex"] },
  // Sidebar (the root dialog, trigger, menu buttons and skeletons are matched in map())
  { comp: "SidebarProvider", module: "sidebar", cls: "sidebar-wrapper", angular: el_("sb-sidebar-provider") },
  { comp: "SidebarInset", module: "sidebar", cls: "sidebar-inset", angular: dir_("sbSidebarInset") },
  { comp: "SidebarRail", module: "sidebar", cls: "sidebar-rail", tag: "button", angular: dir_("sbSidebarRail"), noChildren: true,
    drop: ["type", "data-bs-toggle", "data-bs-target", "aria-label", "tabindex", "aria-controls", "title"] },
  { comp: "SidebarHeader", module: "sidebar", cls: "sidebar-header", angular: el_("sb-sidebar-header") },
  { comp: "SidebarFooter", module: "sidebar", cls: "sidebar-footer", angular: el_("sb-sidebar-footer") },
  { comp: "SidebarContent", module: "sidebar", cls: "sidebar-content", angular: el_("sb-sidebar-content") },
  { comp: "SidebarGroup", module: "sidebar", cls: "sidebar-group", angular: el_("sb-sidebar-group") },
  { comp: "SidebarGroupLabel", module: "sidebar", cls: "sidebar-group-label", angular: dir_("sbSidebarGroupLabel") },
  { comp: "SidebarGroupAction", module: "sidebar", cls: "sidebar-group-action", angular: dir_("sbSidebarGroupAction"), drop: ["type"], ngKeep: ["type"] },
  { comp: "SidebarGroupContent", module: "sidebar", cls: "sidebar-group-content", angular: el_("sb-sidebar-group-content") },
  { comp: "SidebarMenu", module: "sidebar", cls: "sidebar-menu", tag: "ul", angular: dir_("sbSidebarMenu") },
  { comp: "SidebarMenuItem", module: "sidebar", cls: "sidebar-menu-item", tag: "li", angular: dir_("sbSidebarMenuItem") },
  { comp: "SidebarMenuAction", module: "sidebar", cls: "sidebar-menu-action", angular: dir_("sbSidebarMenuAction"),
    bools: { "sidebar-menu-action-hover": "showOnHover" }, drop: ["type"], ngKeep: ["type"] },
  { comp: "SidebarMenuBadge", module: "sidebar", cls: "sidebar-menu-badge", angular: el_("sb-sidebar-menu-badge") },
  { comp: "SidebarMenuSub", module: "sidebar", cls: "sidebar-menu-sub", tag: "ul", angular: dir_("sbSidebarMenuSub") },
  { comp: "SidebarMenuSubItem", module: "sidebar", cls: "sidebar-menu-sub-item", tag: "li", angular: dir_("sbSidebarMenuSubItem") },
  { comp: "SidebarMenuSubButton", module: "sidebar", cls: "sidebar-menu-sub-button", angular: dir_("sbSidebarMenuSubButton"),
    props: { "sidebar-menu-sub-button-sm": ["size", "sm"] }, bools: { active: "isActive" } },
  { comp: "SidebarInput", module: "sidebar", cls: "sidebar-input", tag: "input", angular: dir_("sbSidebarInput"), consume: ["form-control"] },
  { comp: "SidebarSeparator", module: "sidebar", cls: "sidebar-separator", tag: "hr", angular: dir_("sbSidebarSeparator") },
  // Chart
  { comp: "ChartContainer", module: "chart", cls: "chart", angular: el_("sb-chart-container") },
  { comp: "ChartTooltip", module: "chart", cls: "chart-tooltip", angular: el_("sb-chart-tooltip") },
  { comp: "ChartTooltipContent", module: "chart", cls: "chart-tooltip-content", angular: el_("sb-chart-tooltip-content") },
  { comp: "ChartLegend", module: "chart", cls: "chart-legend", angular: el_("sb-chart-legend") },
  { comp: "ChartLegendContent", module: "chart", cls: "chart-legend-content", angular: el_("sb-chart-legend-content") },
  // Command (input wrapper and dialog root are matched in mapComposite)
  { comp: "Command", module: "command", cls: "command", angular: el_("sb-command") },
  { comp: "CommandList", module: "command", cls: "command-list", angular: el_("sb-command-list"), drop: ["role"] },
  { comp: "CommandEmpty", module: "command", cls: "command-empty", angular: el_("sb-command-empty") },
  // CommandGroup is matched in mapComposite (heading text becomes a prop).
  { comp: "CommandItem", module: "command", cls: "command-item", tag: "button", angular: dir_("sbCommandItem"), drop: ["role", "type"], ngKeep: ["type"] },
  { comp: "CommandShortcut", module: "command", cls: "command-shortcut", tag: "span", angular: dir_("sbCommandShortcut") },
  { comp: "CommandSeparator", module: "command", cls: "command-separator", tag: "hr", angular: dir_("sbCommandSeparator") },
  // Data Table
  { comp: "DataTable", module: "data-table", cls: "data-table", angular: el_("sb-data-table") },
  { comp: "DataTableToolbar", module: "data-table", cls: "data-table-toolbar", angular: el_("sb-data-table-toolbar") },
  { comp: "DataTableContent", module: "data-table", cls: "data-table-content", angular: el_("sb-data-table-content") },
  { comp: "DataTableColumnHeader", module: "data-table", cls: "data-table-column-header", tag: "button", angular: dir_("sbDataTableColumnHeader"), drop: ["type"], ngKeep: ["type"] },
  { comp: "DataTablePagination", module: "data-table", cls: "data-table-pagination", angular: el_("sb-data-table-pagination") },
  // Resizable
  { comp: "ResizablePanelGroup", module: "resizable", cls: "resizable-panel-group", angular: el_("sb-resizable-panel-group"), attrProps: { "data-direction": "direction" } },
  { comp: "ResizablePanel", module: "resizable", cls: "resizable-panel", angular: el_("sb-resizable-panel") },
  // Message
  { comp: "Message", module: "message", cls: "message", angular: el_("sb-message"), props: { "message-end": ["align", "end"] } },
  { comp: "MessageGroup", module: "message", cls: "message-group", angular: el_("sb-message-group") },
  { comp: "MessageAvatar", module: "message", cls: "message-avatar", angular: el_("sb-message-avatar") },
  { comp: "MessageContent", module: "message", cls: "message-content", angular: el_("sb-message-content") },
  { comp: "MessageHeader", module: "message", cls: "message-header", angular: el_("sb-message-header") },
  { comp: "MessageFooter", module: "message", cls: "message-footer", angular: el_("sb-message-footer") },
  // Bubble
  { comp: "Bubble", module: "bubble", cls: "bubble", angular: el_("sb-bubble"),
    props: { "bubble-secondary": ["variant", "secondary"], "bubble-muted": ["variant", "muted"], "bubble-tinted": ["variant", "tinted"], "bubble-outline": ["variant", "outline"], "bubble-ghost": ["variant", "ghost"], "bubble-destructive": ["variant", "destructive"], "bubble-end": ["align", "end"] } },
  { comp: "BubbleGroup", module: "bubble", cls: "bubble-group", angular: el_("sb-bubble-group") },
  { comp: "BubbleContent", module: "bubble", cls: "bubble-content", angular: el_("sb-bubble-content"), asChildTags: ["button", "a"], ngDirective: "sbBubbleContent" },
  { comp: "BubbleReactions", module: "bubble", cls: "bubble-reactions", angular: el_("sb-bubble-reactions"), attrProps: { "data-side": "side", "data-align": "align" } },
  // Attachment
  { comp: "Attachment", module: "attachment", cls: "attachment", angular: el_("sb-attachment"),
    props: { "attachment-idle": ["state", "idle"], "attachment-uploading": ["state", "uploading"], "attachment-processing": ["state", "processing"], "attachment-error": ["state", "error"], "attachment-sm": ["size", "sm"], "attachment-xs": ["size", "xs"], "attachment-vertical": ["orientation", "vertical"] }, drop: ["aria-busy"] },
  { comp: "AttachmentGroup", module: "attachment", cls: "attachment-group", angular: el_("sb-attachment-group"), drop: ["role", "tabindex"] },
  { comp: "AttachmentMedia", module: "attachment", cls: "attachment-media", angular: el_("sb-attachment-media"), props: { "attachment-media-image": ["variant", "image"] } },
  { comp: "AttachmentContent", module: "attachment", cls: "attachment-content", angular: el_("sb-attachment-content") },
  { comp: "AttachmentTitle", module: "attachment", cls: "attachment-title", angular: el_("sb-attachment-title") },
  { comp: "AttachmentDescription", module: "attachment", cls: "attachment-description", tag: "p", angular: dir_("sbAttachmentDescription") },
  { comp: "AttachmentActions", module: "attachment", cls: "attachment-actions", angular: el_("sb-attachment-actions") },
  { comp: "AttachmentAction", module: "attachment", cls: "attachment-action", tag: "button", angular: dir_("sbAttachmentAction"),
    consume: ["btn", "btn-text", "btn-icon", "btn-sm"], drop: ["type"], ngKeep: ["type"] },
  { comp: "AttachmentTrigger", module: "attachment", cls: "attachment-trigger", angular: dir_("sbAttachmentTrigger"), asChildTags: ["a"], ngDirective: "sbAttachmentTrigger", noChildren: true },
  // Marker
  { comp: "Marker", module: "marker", cls: "marker", angular: el_("sb-marker"), asChildTags: ["a", "button"], ngDirective: "sbMarker",
    props: { "marker-border": ["variant", "border"], "marker-separator": ["variant", "separator"] } },
  { comp: "MarkerIcon", module: "marker", cls: "marker-icon", angular: el_("sb-marker-icon"), drop: ["aria-hidden"] },
  { comp: "MarkerContent", module: "marker", cls: "marker-content", angular: el_("sb-marker-content") },
  // Questionnaire
  { comp: "Questionnaire", module: "questionnaire", cls: "questionnaire", tag: "form", angular: dir_("sbQuestionnaire") },
  { comp: "QuestionnaireProgress", module: "questionnaire", cls: "questionnaire-progress", angular: el_("sb-questionnaire-progress") },
  { comp: "QuestionnaireItem", module: "questionnaire", cls: "questionnaire-item", tag: "fieldset", angular: dir_("sbQuestionnaireItem"),
    attrBools: { "data-invalid": "invalid", "data-multiple": "multiple" } },
  { comp: "QuestionnaireTitle", module: "questionnaire", cls: "questionnaire-title", tag: "legend", angular: dir_("sbQuestionnaireTitle") },
  { comp: "QuestionnaireDescription", module: "questionnaire", cls: "questionnaire-description", tag: "p", angular: dir_("sbQuestionnaireDescription") },
  { comp: "QuestionnaireChoices", module: "questionnaire", cls: "questionnaire-choices", angular: el_("sb-questionnaire-choices") },
  { comp: "QuestionnaireChoice", module: "questionnaire", cls: "questionnaire-choice", tag: "label", angular: dir_("sbQuestionnaireChoice") },
  { comp: "QuestionnaireChoiceLabel", module: "questionnaire", cls: "questionnaire-choice-label", tag: "span", angular: el_("sb-questionnaire-choice-label") },
  { comp: "QuestionnaireChoiceDescription", module: "questionnaire", cls: "questionnaire-choice-description", tag: "span", angular: el_("sb-questionnaire-choice-description") },
  { comp: "QuestionnaireChoiceShortcut", module: "questionnaire", cls: "questionnaire-choice-shortcut", tag: "span", angular: el_("sb-questionnaire-choice-shortcut") },
  { comp: "QuestionnaireInput", module: "questionnaire", cls: "questionnaire-input", tag: "input", angular: dir_("sbQuestionnaireInput"), consume: ["form-control"] },
  { comp: "QuestionnaireError", module: "questionnaire", cls: "questionnaire-error", angular: el_("sb-questionnaire-error"), drop: ["role"] },
  { comp: "QuestionnaireActions", module: "questionnaire", cls: "questionnaire-actions", angular: el_("sb-questionnaire-actions") },
  { comp: "QuestionnairePrevious", module: "questionnaire", cls: "questionnaire-previous", tag: "button", angular: dir_("sbQuestionnairePrevious"),
    consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"], ngDirective: "sbQuestionnairePrevious" },
  { comp: "QuestionnaireSkip", module: "questionnaire", cls: "questionnaire-skip", tag: "button", angular: dir_("sbQuestionnaireSkip"),
    consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"], ngDirective: "sbQuestionnaireSkip" },
  { comp: "QuestionnaireNext", module: "questionnaire", cls: "questionnaire-next", tag: "button", angular: dir_("sbQuestionnaireNext"),
    consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"], ngDirective: "sbQuestionnaireNext" },
  { comp: "QuestionnaireSubmit", module: "questionnaire", cls: "questionnaire-submit", tag: "button", angular: dir_("sbQuestionnaireSubmit"),
    consume: ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary"], asChildTags: ["a"], ngDirective: "sbQuestionnaireSubmit" },
  // Trace (collapsible roots are matched in mapComposite)
  { comp: "Trace", module: "trace", cls: "trace", angular: el_("sb-trace") },
  { comp: "TraceIcon", module: "trace", cls: "trace-icon", tag: "span", angular: el_("sb-trace-icon"), drop: ["aria-hidden"] },
  { comp: "TraceTitle", module: "trace", cls: "trace-title", tag: "span", angular: el_("sb-trace-title") },
  { comp: "TraceDescription", module: "trace", cls: "trace-description", tag: "span", angular: el_("sb-trace-description") },
  { comp: "TraceCollapsibleContent", module: "trace", cls: "trace-collapsible-content", angular: dir_("sbTraceCollapsibleContent"),
    consume: ["collapse", "show"], drop: ["id"] },
];

for (const r of RULES) {
  COMPONENTS[r.comp] ??= { module: r.module, angular: r.angular, angularImport: "plain" in r.angular ? "" : `Sb${r.comp}` };
}

/** Registers a component matched in map() (Angular import Sb<Name>). */
function reg(comp: string, module: string, angular: ComponentInfo["angular"], extra: Partial<ComponentInfo> = {}): string {
  COMPONENTS[comp] ??= { module, angular, angularImport: "plain" in angular ? "" : `Sb${comp}`, ...extra };
  return comp;
}
/** Non-component imports (helpers, constants): React / Vue only. */
const helper = (name: string, module: string) => reg(name, module, { plain: true });

reg("CodeBlockContent", "code-block", dir_("sbCodeBlockContent"));
reg("CodeBlockCopyButton", "code-block", dir_("sbCodeBlockCopyButton"));
reg("Accordion", "accordion", dir_("sbAccordion"));
reg("AccordionItem", "accordion", dir_("sbAccordionItem"));
reg("AccordionTrigger", "accordion", dir_("sbAccordionTrigger"));
reg("Collapsible", "collapsible", dir_("sbCollapsible"));
reg("CollapsibleTrigger", "collapsible", dir_("sbCollapsibleTrigger"));
reg("Carousel", "carousel", el_("sb-carousel"));
reg("ResizableHandle", "resizable", el_("sb-resizable-handle"));
reg("InputOTP", "input-otp", el_("sb-input-otp"));
reg("InputOTPGroup", "input-otp", el_("sb-input-otp-group"));
reg("InputOTPSlot", "input-otp", el_("sb-input-otp-slot"));
reg("InputOTPSeparator", "input-otp", el_("sb-input-otp-separator"));
reg("Calendar", "calendar", el_("sb-calendar"));
reg("DatePicker", "date-picker", dir_("sbDatePicker"));
reg("DatePickerTrigger", "date-picker", dir_("sbDatePickerTrigger"));
reg("CommandDialog", "command", dir_("sbCommandDialog"));
reg("CommandInput", "command", el_("sb-command-input"));
reg("CommandGroup", "command", el_("sb-command-group"));
reg("TraceLine", "trace", el_("sb-trace-line"));
reg("TraceCollapsible", "trace", dir_("sbTraceCollapsible"));
reg("TraceCollapsibleTrigger", "trace", dir_("sbTraceCollapsibleTrigger"));
const OTP_PATTERNS: Record<string, string> = {
  numeric: helper("REGEXP_ONLY_DIGITS", "input-otp"),
  alpha: helper("REGEXP_ONLY_CHARS", "input-otp"),
  alphanumeric: helper("REGEXP_ONLY_DIGITS_AND_CHARS", "input-otp"),
};
/** The constants' values, for Angular templates (which can't see the imports). */
const OTP_PATTERN_VALUES: Record<string, string> = { numeric: "^\\d+$", alpha: "^[a-zA-Z]+$", alphanumeric: "^[a-zA-Z0-9]+$" };
reg("NavigationMenuTrigger", "navigation-menu", dir_("sbNavigationMenuTrigger"));
reg("NavigationMenuLink", "navigation-menu", dir_("sbNavigationMenuLink"));
helper("navigationMenuTriggerStyle", "navigation-menu");
reg("Popover", "popover", el_("sb-popover"));
reg("PopoverTrigger", "popover", dir_("sbPopoverTrigger"));
reg("PopoverContent", "popover", el_("sb-popover-content"));
reg("HoverCard", "hover-card", el_("sb-hover-card"));
reg("HoverCardTrigger", "hover-card", dir_("sbHoverCardTrigger"));
reg("HoverCardContent", "hover-card", el_("sb-hover-card-content"));
reg("Tooltip", "tooltip", dir_("sbTooltip"));
reg("TooltipTrigger", "tooltip", { plain: true });
reg("TooltipContent", "tooltip", { plain: true });
reg("Toaster", "toast", el_("sb-toaster"));
reg("Toast", "toast", el_("sb-toast"));
helper("buttonVariants", "button");

// Menus: Dropdown Menu, Context Menu and Menubar share Bootstrap's .menu markup and part names.
const MENU_MODULES: Record<string, string> = { DropdownMenu: "dropdown-menu", ContextMenu: "context-menu", Menubar: "menubar" };
/** Parts that are custom elements in Angular (the rest are directives on native elements). */
const MENU_NG_ELEMENTS = new Set(["", "Menu", "Content", "Label", "Shortcut", "Sub", "SubContent"]);
const MENU_PARTS = ["", "Menu", "Trigger", "Content", "Label", "Item", "CheckboxItem", "RadioGroup", "RadioItem", "Shortcut", "Separator", "Sub", "SubTrigger", "SubContent"];
function menuPart(prefix: string, part: string): string {
  const comp = prefix + part;
  return reg(comp, MENU_MODULES[prefix], MENU_NG_ELEMENTS.has(part) ? el_(`sb${kebab(comp)}`) : dir_(`sb${comp}`));
}
for (const prefix of Object.keys(MENU_MODULES)) {
  for (const part of MENU_PARTS) if (part !== "Menu" || prefix === "Menubar") menuPart(prefix, part);
}
/** Prefix of the menu family an element belongs to (a bare .menu is a Dropdown Menu's). */
function menuPrefix(el: El): string {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) {
    const c = classesOf(p);
    if (c.includes("context-menu")) return "ContextMenu";
    if (c.includes("menubar")) return "Menubar";
    if (c.includes("dropdown-menu")) return "DropdownMenu";
  }
  return "DropdownMenu";
}

// Select and Combobox: Bootstrap's combobox (.select root, .menu / .menu-item options).
reg("Select", "select", el_("sb-select"));
reg("SelectTrigger", "select", dir_("sbSelectTrigger"));
reg("SelectValue", "select", dir_("sbSelectValue"));
reg("SelectContent", "select", dir_("sbSelectContent"));
reg("SelectGroup", "select", dir_("sbSelectGroup"));
reg("SelectLabel", "select", dir_("sbSelectLabel"));
reg("SelectItem", "select", dir_("sbSelectItem"));
reg("SelectSeparator", "select", dir_("sbSelectSeparator"));
reg("Combobox", "combobox", el_("sb-combobox"), { angularImport: "SbSelect", ngModule: "select" });
reg("ComboboxTrigger", "combobox", dir_("sbComboboxTrigger"));
reg("ComboboxContent", "combobox", dir_("sbComboboxContent"));
reg("ComboboxInput", "combobox", el_("sb-combobox-input"));
reg("ComboboxEmpty", "combobox", dir_("sbComboboxEmpty"));
reg("ComboboxList", "combobox", dir_("sbComboboxList"));
reg("ComboboxControl", "combobox", el_("sb-combobox-control"));
reg("ComboboxControlInput", "combobox", dir_("sbComboboxControlInput"));
reg("ComboboxControlList", "combobox", dir_("sbComboboxControlList"));
reg("ComboboxControlItem", "combobox", dir_("sbComboboxControlItem"));
for (const part of ["Value", "Group", "Label", "Item", "Separator"]) {
  reg(`Combobox${part}`, "combobox", dir_(`sbSelect${part}`), { angularImport: `SbSelect${part}`, ngModule: "select" });
}
/** The option list of a ComboboxControl: a .menu next to a .combobox-control. */
function isControlList(el: El | null): boolean {
  if (!el || !classesOf(el).includes("menu")) return false;
  const parent = PARENT.get(el);
  return !!parent && parent.children.some((c) => c.type === "el" && classesOf(c).includes("combobox-control"));
}
/** Select or Combobox, for the shared option parts (a Combobox has a .combobox-trigger). */
function selectFamily(el: El): "Select" | "Combobox" {
  const root = classesOf(el).includes("select") ? el : findUp(el, (p) => classesOf(p).includes("select"));
  return root && findAll(root.children, (c) => classesOf(c).includes("combobox-trigger")).length ? "Combobox" : "Select";
}
function findUp(el: El, pred: (p: El) => boolean): El | null {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) if (pred(p)) return p;
  return null;
}

// Tabs, Sidebar
reg("Tabs", "tabs", el_("sb-tabs"));
reg("TabsTrigger", "tabs", dir_("sbTabsTrigger"));
reg("Sidebar", "sidebar", el_("sb-sidebar"));
reg("SidebarTrigger", "sidebar", el_("sb-sidebar-trigger"));
reg("SidebarMenuButton", "sidebar", dir_("sbSidebarMenuButton"));
reg("SidebarMenuSkeleton", "sidebar", el_("sb-sidebar-menu-skeleton"));

function applyRule(el: El, parent: El | null, cls: string[]): Mapped | null {
  for (const r of RULES) {
    if (r.cls ? !cls.includes(r.cls) : !r.tag) continue;
    if (r.all && !r.all.every((c) => cls.includes(c))) continue;
    if (r.tag && el.tag !== r.tag) continue;
    if (r.within && !(parent && classesOf(parent).includes(r.within))) continue;
    if (r.inside && !hasAncestor(el, r.inside)) continue;
    const props: [string, string][] = [];
    for (const [c, pv] of Object.entries(r.props ?? {})) if (cls.includes(c)) props.push(pv);
    for (const [a, p] of Object.entries(r.attrProps ?? {})) {
      const v = attr(el, a);
      if (v !== undefined && v !== null) props.push([p, v]);
    }
    const consumed = new Set([r.cls ?? "", ...(r.all ?? []), ...(r.consume ?? []), ...Object.keys(r.props ?? {}), ...Object.keys(r.bools ?? {})]);
    const asChild = Boolean(r.asChildTags?.includes(el.tag));
    const dropped = new Set([...(r.drop ?? []), ...Object.keys(r.attrProps ?? {}), ...Object.keys(r.attrBools ?? {})]);
    const attrBools = Object.entries(r.attrBools ?? {}).filter(([a]) => hasAttr(el, a) && attr(el, a) !== "false").map(([, b]) => b);
    return {
      comp: r.comp,
      tag: el.tag,
      props,
      attrs: el.attrs.filter(([n]) => n !== "class" && !dropped.has(n)),
      classes: cls.filter((c) => !consumed.has(c)),
      children: r.noChildren ? [] : el.children,
      asChild,
      checked: false,
      bools: [...Object.entries(r.bools ?? {}).filter(([c]) => cls.includes(c)).map(([, b]) => b), ...attrBools],
      ngDirective: asChild ? r.ngDirective : undefined,
      ng: r.ngKeep ? { attrs: el.attrs.filter(([n]) => n !== "class" && (!dropped.has(n) || r.ngKeep!.includes(n))) } : undefined,
    };
  }
  return null;
}

function hasAncestor(el: El, c: string): boolean {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) if (classesOf(p).includes(c)) return true;
  return false;
}

interface Mapped {
  comp: string;
  /** Native element the component renders (used for Angular directives and asChild links). */
  tag: string;
  props: [string, string][];
  attrs: Attr[];
  classes: string[];
  children: Node[];
  asChild: boolean;
  /** Boolean "checked" state passed as a prop (Checkbox, Switch). */
  checked: boolean;
  /** Non-string props: React `name={expr}`, Vue `:name="expr"`, Angular `[name]="expr"`. */
  exprProps?: [string, string][];
  /** Boolean props set to true: React/Vue bare attribute, Angular `[name]="true"`. */
  bools?: string[];
  /** Angular directive to use instead of the component's element (asChild on another tag). */
  ngDirective?: string;
  /** Angular overrides, where the Angular API differs from React/Vue. */
  ng?: { tag?: string; props?: [string, string][]; exprProps?: [string, string][]; bools?: string[]; attrs?: Attr[]; children?: Node[]; classes?: string[]; checked?: boolean };
  /** Vue overrides (e.g. `:class` where React takes `className={…}`). */
  vue?: { exprProps?: [string, string][] };
  /** Generated children (already serialized), instead of `children`. */
  rawChildren?: (fw: Framework, used: Set<string>) => string;
  /** Verbatim text of a <pre>: React `{`…`}`, Vue a `code` const, Angular escaped text. */
  codeText?: string;
  /** Non-component imports the React / Vue markup needs (buttonVariants, REGEXP_ONLY_DIGITS …). */
  uses?: string[];
}

type El = Extract<Node, { type: "el" }>;
const isEl = (n: Node): n is El => n.type === "el";
const childEls = (el: El) => el.children.filter(isEl);
function findAll(nodes: Node[], pred: (el: El) => boolean, out: El[] = []): El[] {
  for (const n of nodes) {
    if (!isEl(n)) continue;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  }
  return out;
}
const attr = (el: El, name: string) => el.attrs.find(([n]) => n === name)?.[1];
const hasAttr = (el: El, name: string) => el.attrs.some(([n]) => n === name);
/** Number literal if the string is one, else a quoted string (for expression props). */
const literal = (v: string) => (/^-?\d+(\.\d+)?$/.test(v) ? v : JSON.stringify(v));

const classesOf = (el: Extract<Node, { type: "el" }>) => (el.attrs.find(([n]) => n === "class")?.[1] ?? "").split(/\s+/).filter(Boolean);
const without = (attrs: Attr[], ...names: string[]) => attrs.filter(([n]) => n !== "class" && !names.includes(n));

function map(el: El, parent: El | null = null): Mapped | null {
  const cls = classesOf(el);
  const parentHas = (c: string) => (parent ? classesOf(parent).includes(c) : false);
  const has = (c: string) => cls.includes(c);
  const rest = (consumed: string[]) => cls.filter((c) => !consumed.includes(c));
  const base = (comp: string, consumed: string[], extra: Partial<Mapped> = {}): Mapped => ({
    comp,
    tag: el.tag,
    props: [],
    attrs: without(el.attrs),
    classes: rest(consumed),
    children: el.children,
    asChild: false,
    checked: false,
    ...extra,
  });

  const ruled = applyRule(el, parent, cls);
  if (ruled) return ruled;
  const composite = mapComposite({ el, parent, cls, has, parentHas, base });
  if (composite) return composite;

  // Breadcrumb: <nav aria-label="breadcrumb"> around an <ol class="breadcrumb">.
  if (el.tag === "nav" && childEls(el).some((c) => classesOf(c).includes("breadcrumb"))) {
    COMPONENTS.Breadcrumb ??= { module: "breadcrumb", angular: { directive: "sbBreadcrumb" }, angularImport: "SbBreadcrumb" };
    return base("Breadcrumb", [], { attrs: without(el.attrs, "aria-label") });
  }
  // Table: <div class="table-container"><table class="table">…</table></div> is one <Table>.
  if (has("table-container")) {
    const table = childEls(el).find((c) => c.tag === "table" && classesOf(c).includes("table"));
    if (table && childEls(el).length === 1) {
      COMPONENTS.Table ??= { module: "table", angular: { element: "sb-table" }, angularImport: "SbTable" };
      return { ...base("Table", ["table-container"]), attrs: without(table.attrs), classes: classesOf(table).filter((c) => c !== "table"), children: table.children };
    }
  }
  // Aspect Ratio: ratio-16x9 etc. or --bs-ratio -> ratio={16 / 9}.
  const ratioClass = cls.find((c) => /^ratio-\d+x\d+$/.test(c));
  if (has("aspect-ratio")) {
    COMPONENTS.AspectRatio ??= { module: "aspect-ratio", angular: { element: "sb-aspect-ratio" }, angularImport: "SbAspectRatio" };
    const style = attr(el, "style") ?? "";
    const fromStyle = style.match(/--bs-ratio:\s*([^;]+);?\s*/);
    const ratio = ratioClass ? ratioClass.slice(6).replace("x", " / ") : fromStyle?.[1].trim();
    const restStyle = style.replace(/--bs-ratio:\s*[^;]+;?\s*/, "").trim();
    return base("AspectRatio", ["aspect-ratio", ...(ratioClass ? [ratioClass] : [])], {
      exprProps: ratio ? [["ratio", ratio]] : [],
      attrs: without(el.attrs, "style").concat(restStyle ? [["style", restStyle]] : []),
    });
  }
  // Separator: .separator (horizontal) or Bootstrap's .vr (vertical); role="separator" = not decorative.
  if ((has("separator") || (has("vr") && el.tag === "div")) && !has("btn-group-separator")) {
    COMPONENTS.Separator ??= { module: "separator", angular: { element: "sb-separator" }, angularImport: "SbSeparator" };
    return base("Separator", ["separator", "vr"], {
      props: has("vr") ? [["orientation", "vertical"]] : [],
      exprProps: attr(el, "role") === "separator" ? [["decorative", "false"]] : [],
      attrs: without(el.attrs, "role", "aria-orientation"),
      children: [],
    });
  }
  // Progress: value from aria-valuenow, max when it isn't 100; the bar is built in.
  if (has("progress") && attr(el, "role") === "progressbar") {
    COMPONENTS.Progress ??= { module: "progress", angular: { element: "sb-progress" }, angularImport: "SbProgress" };
    const now = attr(el, "aria-valuenow");
    const max = attr(el, "aria-valuemax");
    return base("Progress", ["progress"], {
      exprProps: [...(now != null ? [["value", now] as [string, string]] : []), ...(max != null && max !== "100" ? [["max", max] as [string, string]] : [])],
      attrs: without(el.attrs, "role", "aria-valuenow", "aria-valuemin", "aria-valuemax"),
      children: [],
    });
  }
  // Overlay content: <dialog class="dialog|drawer …"> (the close X and drawer handle are built in).
  if (el.tag === "dialog") {
    const family = familyOf(el);
    if (family) {
      const comp = `${family.root}Content`;
      COMPONENTS[comp] ??= { module: family.module, angular: { directive: `sb${comp}` }, angularImport: `Sb${comp}` };
      const kids = el.children;
      const isClose = (n?: Node) => Boolean(n && isEl(n) && classesOf(n).includes("btn-close"));
      const isHandle = (n?: Node) => Boolean(n && isEl(n) && classesOf(n).includes("drawer-handle"));
      const hasClose = kids.some(isClose);
      const children = kids.filter((n, i) => !isClose(n) && !isHandle(n) && !(n.type === "text" && !n.value.trim() && (isClose(kids[i + 1]) || isHandle(kids[i + 1]))));
      const props: [string, string][] = [];
      if (family === FAMILIES.AlertDialog && has("dialog-sm")) props.push(["size", "sm"]);
      if (family === FAMILIES.Sheet) {
        const side = has("drawer-start") ? "left" : has("drawer-top") ? "top" : has("drawer-bottom") ? "bottom" : null;
        if (side) props.push(["side", side]);
      }
      const exprProps: [string, string][] = !hasClose && (family === FAMILIES.Dialog || family === FAMILIES.Sheet) ? [["showCloseButton", "false"]] : [];
      return base(comp, ["dialog", "alert-dialog", "drawer", "sheet", "drawer-start", "drawer-end", "drawer-top", "drawer-bottom", ...(family === FAMILIES.AlertDialog ? ["dialog-sm"] : [])], {
        props, exprProps, children,
        attrs: without(el.attrs, "id", "aria-labelledby", "aria-describedby", "role", "data-bs-backdrop"),
      });
    }
  }
  // Alert Dialog footer buttons: the last is the Action, the others Cancel.
  if (el.tag === "button" && parentHas("dialog-footer") && familyAround(el) === FAMILIES.AlertDialog && parent) {
    const buttons = childEls(parent).filter((c) => c.tag === "button");
    const action = buttons[buttons.length - 1] === el;
    const comp = action ? "AlertDialogAction" : "AlertDialogCancel";
    const variant = action ? (has("theme-danger") ? "destructive" : has("btn-outline") ? "outline" : null)
      : has("btn-text") ? "ghost" : has("btn-solid") ? "default" : null;
    return base(comp, ["btn", "btn-solid", "btn-outline", "btn-text", "theme-primary", "theme-danger", "theme-secondary"], {
      props: variant ? [["variant", variant]] : [],
      attrs: without(el.attrs, "type", "data-bs-dismiss"),
    });
  }
  // Pagination links are buttons: ghost, outline when current (isActive), icon-sized by default.
  if (el.tag === "a" && has("btn") && parentHas("page-item")) {
    COMPONENTS.PaginationLink ??= { module: "pagination", angular: { directive: "sbPaginationLink" }, angularImport: "SbPaginationLink" };
    const size = has("btn-icon") ? null : has("btn-sm") ? "sm" : has("btn-lg") ? "lg" : "default";
    return base("PaginationLink", ["btn", "btn-text", "btn-outline", "btn-icon", "btn-sm", "btn-lg"], {
      props: size ? [["size", size]] : [],
      attrs: without(el.attrs, "aria-current"),
      bools: has("btn-outline") ? ["isActive"] : [],
    });
  }

  // Toggle: a pressed-state button (before Button, which also matches .btn).
  if (el.tag === "button" && has("toggle")) {
    const props: [string, string][] = [];
    if (has("toggle-outline")) props.push(["variant", "outline"]);
    if (has("btn-sm")) props.push(["size", "sm"]);
    if (has("btn-lg")) props.push(["size", "lg"]);
    return base("Toggle", ["btn", "toggle", "toggle-outline", "btn-sm", "btn-lg"], {
      props,
      attrs: without(el.attrs, "type", "data-bs-toggle", "aria-pressed"),
      bools: attr(el, "aria-pressed") === "true" ? ["defaultPressed"] : [],
    });
  }
  // Toggle Group items: <label class="btn toggle btn-check"><input …>…</label>
  if (el.tag === "label" && has("btn-check") && has("toggle")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const siblings = parent ? childEls(parent).filter((c) => classesOf(c).includes("btn-check")) : [el];
    const shared = (c: string) => siblings.every((s) => classesOf(s).includes(c));
    const props: [string, string][] = [];
    const ngProps: [string, string][] = [];
    for (const [c, k, v] of [["toggle-outline", "variant", "outline"], ["btn-sm", "size", "sm"], ["btn-lg", "size", "lg"]] as const) {
      if (has(c)) ngProps.push([k, v]);
      if (has(c) && !shared(c)) props.push([k, v]);
    }
    if (input) props.unshift(["value", attr(input, "value") ?? ""]);
    const inputAttrs = input ? input.attrs.filter(([n]) => ["aria-label", "id"].includes(n)) : [];
    return base("ToggleGroupItem", ["btn", "toggle", "toggle-outline", "btn-check", "btn-sm", "btn-lg"], {
      props,
      attrs: [...without(el.attrs), ...inputAttrs],
      bools: input && hasAttr(input, "disabled") ? ["disabled"] : [],
      children: el.children.filter((c) => c !== input),
      ng: { props: ngProps, bools: [], attrs: without(el.attrs), children: el.children },
    });
  }
  if (has("toggle-group")) {
    const items = childEls(el).filter((c) => classesOf(c).includes("btn-check"));
    const inputs = items.map((i) => childEls(i).find((c) => c.tag === "input")).filter((i): i is El => Boolean(i));
    const multiple = inputs.some((i) => attr(i, "type") === "checkbox");
    const checked = inputs.filter((i) => hasAttr(i, "checked")).map((i) => attr(i, "value") ?? "");
    const shared = (c: string) => items.length > 0 && items.every((i) => classesOf(i).includes(c));
    const props: [string, string][] = [["type", multiple ? "multiple" : "single"]];
    const exprProps: [string, string][] = [];
    if (shared("toggle-outline")) props.push(["variant", "outline"]);
    if (shared("btn-sm")) props.push(["size", "sm"]);
    if (shared("btn-lg")) props.push(["size", "lg"]);
    if (multiple && checked.length) exprProps.push(["defaultValue", `[${checked.map((v) => JSON.stringify(v).replace(/"/g, "'")).join(", ")}]`]);
    if (!multiple && checked.length) props.push(["defaultValue", checked[0]]);
    // Spacing: .btn-group joins the items (spacing 0); --sb-toggle-group-spacing sets any other step.
    const spacingVar = /--sb-toggle-group-spacing:\s*([\d.]+);?\s*/;
    const style = attr(el, "style") ?? "";
    const spacing = has("btn-group") ? "0" : style.match(spacingVar)?.[1];
    const spacingProps: [string, string][] = spacing !== undefined ? [["spacing", spacing]] : [];
    const restStyle = style.replace(spacingVar, "").trim();
    const attrs = without(el.attrs, "role", "style").concat(restStyle ? [["style", restStyle]] : []);
    return base("ToggleGroup", ["btn-group", "toggle-group"], {
      props,
      exprProps: [...spacingProps, ...exprProps],
      attrs,
      ng: { props: [["type", multiple ? "multiple" : "single"]], exprProps: spacingProps },
    });
  }
  if (has("btn-group") || has("btn-group-vertical")) {
    return base("ButtonGroup", ["btn-group", "btn-group-vertical"], {
      props: has("btn-group-vertical") ? [["orientation", "vertical"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("btn-group-separator")) {
    return base("ButtonGroupSeparator", ["btn-group-separator"], { attrs: without(el.attrs, "role", "aria-orientation") });
  }
  if (has("btn-group-text")) return base("ButtonGroupText", ["btn-group-text"]);

  // Input Group
  if (has("input-group")) return base("InputGroup", ["input-group"], { attrs: without(el.attrs, "role") });
  if (has("input-group-text")) {
    const align = has("input-group-text-block-start") ? "block-start" : has("input-group-text-block-end") ? "block-end" : null;
    return base("InputGroupAddon", ["input-group-text", "input-group-text-block-start", "input-group-text-block-end"], {
      props: align ? [["align", align]] : [],
    });
  }

  // Field
  if (el.tag === "fieldset" && has("field-set")) return base("FieldSet", ["field-set"]);
  if (el.tag === "legend" && has("field-legend")) {
    return base("FieldLegend", ["field-legend", "field-legend-label"], {
      props: has("field-legend-label") ? [["variant", "label"]] : [],
    });
  }
  if (has("field-group")) return base("FieldGroup", ["field-group"]);
  if (has("form-field")) {
    return base("Field", ["form-field", "form-field-horizontal"], {
      props: has("form-field-horizontal") ? [["orientation", "horizontal"]] : [],
      attrs: without(el.attrs, "role"),
    });
  }
  if (has("form-field-content")) return base("FieldContent", ["form-field-content"]);
  const inField = parentHas("form-field") || parentHas("form-field-content") || parentHas("field-set");
  if (el.tag === "label" && has("form-label") && inField) return base("FieldLabel", ["form-label"]);
  if (has("field-title")) return base("FieldTitle", ["field-title"]);
  if (has("form-text") && inField) return base("FieldDescription", ["form-text"]);
  if (has("field-separator")) {
    const span = childEls(el).find((c) => c.tag === "span");
    return base("FieldSeparator", ["field-separator"], { children: span ? span.children : [] });
  }
  if (has("field-error")) return base("FieldError", ["field-error"], { attrs: without(el.attrs, "role") });

  // Textarea, Native Select
  if (el.tag === "textarea" && has("form-control")) return base("Textarea", ["form-control"]);
  if (el.tag === "select" && has("form-control")) {
    const size: [string, string][] = has("form-control-sm") ? [["size", "sm"]] : [];
    return base("NativeSelect", ["form-control", "form-control-sm"], {
      props: size,
      ng: { props: has("form-control-sm") ? [["controlSize", "sm"]] : [] },
    });
  }
  if (el.tag === "option" && parent && (parent.tag === "select" || parent.tag === "optgroup")) return base("NativeSelectOption", []);
  if (el.tag === "optgroup") return base("NativeSelectOptGroup", []);

  // Radio Group
  if (has("radio-group")) {
    const checked = findAll(el.children, (c) => c.tag === "input" && classesOf(c).includes("radio") && hasAttr(c, "checked"))[0];
    return base("RadioGroup", ["radio-group"], {
      props: checked ? [["defaultValue", attr(checked, "value") ?? ""]] : [],
      attrs: without(el.attrs, "role"),
      ng: { props: [] },
    });
  }
  // Outside a .radio-group (Questionnaire's choices) a radio stays a native input: name and checked are its own.
  if (el.tag === "input" && has("radio") && hasAncestor(el, "radio-group")) {
    return base("RadioGroupItem", ["radio"], {
      attrs: without(el.attrs, "type", "name", "checked"),
      ng: { attrs: [["type", "radio"], ...without(el.attrs, "type")] },
    });
  }

  // Slider: <div class="form-range"><input type="range" class="form-range-input" …></div>
  if (has("form-range")) {
    const input = childEls(el).find((c) => c.tag === "input");
    if (input) {
      const exprProps: [string, string][] = [];
      const value = attr(input, "value");
      if (value != null) exprProps.push(["defaultValue", literal(value)]);
      for (const [n, dflt] of [["min", "0"], ["max", "100"], ["step", "1"]] as const) {
        const v = attr(input, n);
        if (v != null && v !== dflt) exprProps.push([n, literal(v)]);
      }
      const rest = input.attrs.filter(([n]) => !["type", "class", "min", "max", "step", "value"].includes(n));
      return base("Slider", ["form-range"], {
        exprProps,
        attrs: [...without(el.attrs), ...rest.filter(([n]) => n !== "disabled")],
        bools: hasAttr(input, "disabled") ? ["disabled"] : [],
        children: [],
      });
    }
  }

  if ((el.tag === "button" || el.tag === "a") && has("btn")) {
    const variant = has("btn-outline") ? "outline" : has("btn-text") ? "ghost" : has("btn-link") ? "link"
      : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    const size = has("btn-icon") ? (has("btn-sm") ? "icon-sm" : has("btn-lg") ? "icon-lg" : "icon")
      : has("btn-sm") ? "sm" : has("btn-lg") ? "lg" : "default";
    const props: [string, string][] = [];
    if (variant !== "default") props.push(["variant", variant]);
    if (size !== "default") props.push(["size", size]);
    return base("Button", ["btn", "btn-solid", "btn-outline", "btn-text", "btn-link", "btn-icon", "btn-sm", "btn-lg", "theme-primary", "theme-secondary", "theme-danger"], {
      props,
      asChild: el.tag === "a",
    });
  }
  if ((el.tag === "span" || el.tag === "a") && has("badge")) {
    const variant = has("badge-outline") ? "outline" : has("theme-secondary") ? "secondary" : has("theme-danger") ? "destructive" : "default";
    return base("Badge", ["badge", "badge-outline", "theme-primary", "theme-secondary", "theme-danger"], {
      props: variant === "default" ? [] : [["variant", variant]],
      asChild: el.tag === "a",
    });
  }
  const simple: [string, string][] = [
    ["card", "Card"], ["card-header", "CardHeader"], ["card-title", "CardTitle"], ["card-description", "CardDescription"],
    ["card-action", "CardAction"], ["card-body", "CardContent"], ["card-footer", "CardFooter"],
    ["alert-title", "AlertTitle"], ["alert-heading", "AlertTitle"], ["alert-description", "AlertDescription"],
  ];
  for (const [c, comp] of simple) if (has(c)) return base(comp, [c]);
  if (has("alert")) {
    const m = base("Alert", ["alert", "theme-danger"], { props: has("theme-danger") ? [["variant", "destructive"]] : [] });
    m.attrs = m.attrs.filter(([n, v]) => !(n === "role" && v === "alert"));
    return m;
  }
  if (el.tag === "input" && has("form-control")) return base("Input", ["form-control"]);
  // Only .form-label is the Label component: a bare <label> stays plain, so the HTML tab shows what Label renders.
  if (el.tag === "label" && has("form-label")) return base("Label", ["form-label"]);
  if (el.tag === "input" && has("check")) {
    const checked = el.attrs.some(([n]) => n === "checked");
    return base("Checkbox", ["check"], { attrs: without(el.attrs, "type", "checked"), checked });
  }
  if (has("switch")) {
    const input = el.children.find((c): c is Extract<Node, { type: "el" }> => c.type === "el" && c.tag === "input");
    if (input) {
      const size = has("switch-sm") ? "sm" : has("switch-lg") ? "lg" : null;
      return base("Switch", ["switch", "switch-sm", "switch-lg"], {
        props: size ? [["size", size]] : [],
        attrs: without(input.attrs, "type", "role", "checked"),
        checked: input.attrs.some(([n]) => n === "checked"),
        children: [],
      });
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Composite components: parts whose props come from attributes, styles, siblings or
// children, or whose usage differs from the markup's structure.
// ---------------------------------------------------------------------------

interface MapContext {
  el: El;
  parent: El | null;
  cls: string[];
  has: (c: string) => boolean;
  parentHas: (c: string) => boolean;
  base: (comp: string, consumed: string[], extra?: Partial<Mapped>) => Mapped;
}

/** Children without the matching elements (and the whitespace line before each). */
function dropChildren(children: Node[], pred: (el: El) => boolean): Node[] {
  const hit = (n?: Node) => Boolean(n && isEl(n) && pred(n));
  return children.filter((n, i) => !hit(n) && !(n.type === "text" && !n.value.trim() && hit(children[i + 1])));
}

/** Takes one declaration out of an inline style: its value and the rest. */
function takeStyle(style: string, prop: string): { value?: string; rest: string } {
  const re = new RegExp(`(?:^|;)\\s*${prop.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:\\s*([^;]+);?`);
  const m = style.match(re);
  if (!m) return { rest: style };
  const rest = (style.slice(0, m.index) + (m.index ? ";" : "") + style.slice(m.index! + m[0].length)).replace(/^;\s*|;\s*$/g, "").trim();
  return { value: m[1].trim(), rest };
}
const styleAttr = (style: string): Attr[] => (style ? [["style", style]] : []);
/** "12px" / "200ms" -> "12". */
const num = (v: string) => v.replace(/(px|ms)$/, "");

function mapComposite({ el, parent, cls, has, parentHas, base }: MapContext): Mapped | null {
  const tag = el.tag;

  // ----- Resizable handle: the grip child means withHandle; orientation comes from the group.
  if (has("resizable-handle")) {
    const grip = childEls(el).some((c) => classesOf(c).includes("resizable-handle-grip"));
    return base("ResizableHandle", ["resizable-handle"], {
      bools: grip ? ["withHandle"] : [],
      attrs: without(el.attrs, "role", "tabindex", "aria-orientation"),
      children: [],
    });
  }

  // ----- Trace line: with a status, the component renders the visually hidden status text.
  if (tag === "span" && has("trace-line")) {
    const status = has("trace-line-running") ? "running" : has("trace-line-error") ? "error" : has("trace-line-pending") ? "pending" : null;
    return base("TraceLine", ["trace-line", "trace-line-running", "trace-line-error", "trace-line-pending"], {
      props: status ? [["status", status]] : [],
      attrs: without(el.attrs, "data-status"),
      children: status ? dropChildren(el.children, (c) => classesOf(c).includes("visually-hidden")) : el.children,
    });
  }

  // ----- Code Block ----------------------------------------------------------
  if (tag === "pre" && has("code-block-content")) {
    const code = childEls(el).find((c) => c.tag === "code");
    const inner = code ? code.children : el.children;
    const lines = inner.some((n) => isEl(n) && classesOf(n).includes("code-block-line"));
    const numbered = has("code-block-numbered");
    let style = attr(el, "style") ?? "";
    const counter = takeStyle(style, "counter-reset");
    const start = numbered ? counter.value?.match(/^line\s+(-?\d+)$/) : null;
    if (start) style = takeStyle(counter.rest, "--code-block-gutter").rest;
    return base("CodeBlockContent", ["code-block-content", "code-block-numbered", "code-block-wrap"], {
      bools: [...(numbered ? ["lineNumbers"] : []), ...(has("code-block-wrap") ? ["wrap"] : [])],
      exprProps: start ? [["startLine", String(Number(start[1]) + 1)]] : [],
      attrs: [...without(el.attrs, "dir", "tabindex", "style"), ...styleAttr(style)],
      children: lines ? inner : [],
      codeText: lines ? undefined : decode(inner.map((n) => (n.type === "text" ? n.value : "")).join("")),
    });
  }
  if (tag === "button" && hasAttr(el, "data-code-block-copy")) {
    return base("CodeBlockCopyButton", cls, { attrs: without(el.attrs, "type", "aria-label", "data-code-block-copy"), children: [] });
  }

  // ----- Accordion: items get values item-1, item-2 … (the HTML has none) ---------
  if (tag === "div" && has("accordion")) {
    const items = childEls(el).filter((c) => c.tag === "details");
    const names = items.map((i) => attr(i, "name"));
    const single = items.length > 0 && names.every((n) => n && n === names[0]);
    const open = items.flatMap((it, i) => (hasAttr(it, "open") ? [`item-${i + 1}`] : []));
    const props: [string, string][] = [["type", single ? "single" : "multiple"]];
    if (single && open.length) props.push(["defaultValue", open[0]]);
    const exprProps: [string, string][] = !single && open.length ? [["defaultValue", `[${open.map((v) => `'${v}'`).join(", ")}]`]] : [];
    return base("Accordion", ["accordion"], {
      props, exprProps,
      bools: single ? ["collapsible"] : [],
      ng: { props: props.map(([k, v]) => [k === "defaultValue" ? "value" : k, v]) },
    });
  }
  if (tag === "details" && has("accordion-item")) {
    const index = parent ? childEls(parent).filter((c) => c.tag === "details").indexOf(el) : 0;
    const summary = childEls(el).find((c) => c.tag === "summary");
    return base("AccordionItem", ["accordion-item"], {
      props: [["value", `item-${index + 1}`]],
      attrs: without(el.attrs, "name", "open"),
      bools: summary && attr(summary, "aria-disabled") === "true" ? ["disabled"] : [],
    });
  }
  if (tag === "summary" && has("accordion-header")) {
    return base("AccordionTrigger", ["accordion-header"], {
      attrs: without(el.attrs, "aria-disabled", "tabindex"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("accordion-icon")),
    });
  }

  // ----- Collapsible -------------------------------------------------------------
  if (tag === "div" && has("collapsible") && !has("trace-collapsible")) {
    const open = childEls(el).some((c) => classesOf(c).includes("collapse") && classesOf(c).includes("show"));
    return base("Collapsible", ["collapsible"], { bools: open ? ["defaultOpen"] : [], ng: { bools: open ? ["open"] : [] } });
  }

  // ----- Calendar / Date Picker (Bootstrap Datepicker) ----------------------------
  const datepickerAttrs = [
    "data-bs-toggle", "data-bs-inline", "data-bs-selection-mode", "data-bs-selected-dates",
    "data-bs-display-months-count", "data-bs-date-min", "data-bs-date-max", "data-bs-first-weekday", "data-bs-locale",
  ] as const;
  const datepickerProps = (node: El) => {
    const modeAttr = attr(node, "data-bs-selection-mode");
    const mode = modeAttr === "multiple-ranged" ? "range" : modeAttr === "multiple" ? "multiple" : null;
    const months = attr(node, "data-bs-display-months-count");
    const selected = attr(node, "data-bs-selected-dates");
    const props: [string, string][] = [];
    const exprProps: [string, string][] = [];
    if (mode) props.push(["mode", mode]);
    if (months) exprProps.push(["numberOfMonths", months]);
    if (selected) {
      try {
        const dates = JSON.parse(selected) as unknown;
        if (Array.isArray(dates) && dates.every((d) => typeof d === "string")) {
          exprProps.push(["defaultSelected", JSON.stringify(dates)]);
        }
      } catch { /* keep raw attr out of usage */ }
    }
    for (const [a, p] of [["data-bs-date-min", "dateMin"], ["data-bs-date-max", "dateMax"], ["data-bs-first-weekday", "firstWeekday"], ["data-bs-locale", "locale"]] as const) {
      const v = attr(node, a);
      if (v != null) (a === "data-bs-first-weekday" ? exprProps : props).push([p, v]);
    }
    return { props, exprProps, attrs: without(node.attrs, ...datepickerAttrs) };
  };
  if (has("calendar") && attr(el, "data-bs-toggle") === "datepicker") {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("Calendar", ["calendar"], { props, exprProps, attrs, children: [] });
  }
  if (tag === "input" && has("date-picker")) {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("DatePicker", ["form-control", "date-picker"], {
      props, exprProps,
      attrs: attrs.filter(([n]) => n !== "type"),
      children: [],
    });
  }
  if (tag === "button" && has("date-picker-trigger")) {
    const { props, exprProps, attrs } = datepickerProps(el);
    return base("DatePickerTrigger", ["btn", "btn-outline", "date-picker-trigger"], {
      props, exprProps,
      attrs: attrs.filter(([n]) => n !== "type" && n !== "aria-haspopup"),
      children: [],
    });
  }

  // ----- Command -----------------------------------------------------------------
  if (tag === "dialog" && has("command-dialog")) {
    const kids = childEls(el);
    const command = kids.find((c) => classesOf(c).includes("command"));
    const children = command ? command.children : el.children.filter((n) => !(isEl(n) && (classesOf(n).includes("dialog-header") || classesOf(n).includes("btn-close"))));
    return base("CommandDialog", ["dialog", "command-dialog"], {
      attrs: without(el.attrs, "id", "aria-labelledby", "aria-describedby"),
      children,
    });
  }
  if (has("command-input-wrapper")) {
    const input = childEls(el).find((c) => c.tag === "input" && classesOf(c).includes("command-input"));
    const attrs = input ? without(input.attrs, "type", "autocomplete") : without(el.attrs);
    return base("CommandInput", ["command-input-wrapper", "command-input"], {
      attrs,
      children: [],
      // <sb-command-input> forwards aria-label to its inner <input> through the ariaLabel input.
      ng: { attrs: attrs.map(([n, v]): Attr => [n === "aria-label" ? "ariaLabel" : n, v]) },
    });
  }
  if (has("command-group")) {
    const heading = childEls(el).find((c) => classesOf(c).includes("command-group-heading"));
    const headingText = heading ? heading.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim() : "";
    return base("CommandGroup", ["command-group"], {
      props: headingText ? [["heading", headingText]] : [],
      attrs: without(el.attrs, "role", "aria-labelledby"),
      children: el.children.filter((n) => !(isEl(n) && classesOf(n).includes("command-group-heading"))),
    });
  }

  // ----- Trace collapsible (details/summary or Collapsible classes) --------------
  if ((tag === "details" || tag === "div") && has("trace-collapsible")) {
    const open = hasAttr(el, "open") || childEls(el).some((c) => classesOf(c).includes("collapse") && classesOf(c).includes("show"));
    return base("TraceCollapsible", ["trace-collapsible", "collapsible"], {
      bools: open ? ["defaultOpen"] : [],
      ng: { tag: "div", bools: open ? ["open"] : [], attrs: without(el.attrs, "open") },
      attrs: without(el.attrs, "open"),
    });
  }
  if (tag === "summary" && has("trace-collapsible-trigger")) {
    return base("TraceCollapsibleTrigger", ["trace-collapsible-trigger"], {
      ng: { tag: "button" },
      children: dropChildren(el.children, (c) => classesOf(c).includes("collapsible-icon") || classesOf(c).includes("trace-icon") && classesOf(c).includes("collapsible-icon")),
    });
  }

  // ----- Carousel ----------------------------------------------------------------
  if (tag === "div" && has("carousel")) {
    const opts = [...(attr(el, "data-bs-ends") !== "stop" ? ["loop: true"] : []), ...(has("carousel-center") ? ["align: 'center'"] : [])];
    const autoplay = attr(el, "data-bs-autoplay") === "true";
    const interval = attr(el, "data-bs-interval");
    return base("Carousel", ["carousel", "carousel-center"], {
      exprProps: [...(opts.length ? [["opts", `{ ${opts.join(", ")} }`] as [string, string]] : []), ...(autoplay && interval ? [["autoplay", interval] as [string, string]] : [])],
      bools: autoplay && !interval ? ["autoplay"] : [],
      attrs: without(el.attrs, "id", "role", "aria-roledescription", "data-bs-ends", "data-bs-autoplay", "data-bs-interval", ...(attr(el, "aria-label") === "Carousel" ? ["aria-label"] : [])),
    });
  }

  // ----- Input OTP: one <input>; the slots are generated from maxlength / data-bs-groups ---
  if (has("otp") && hasAttr(el, "data-bs-otp")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const length = Number((input && attr(input, "maxlength")) ?? 6);
    let groups = [length];
    try {
      const g: unknown = JSON.parse(attr(el, "data-bs-groups") ?? "null");
      if (Array.isArray(g) && g.every((n) => typeof n === "number")) groups = g;
    } catch { /* keep one group */ }
    const type = attr(el, "data-bs-type");
    const pattern = type ? OTP_PATTERNS[type] : undefined;
    const size = has("otp-sm") ? "sm" : has("otp-lg") ? "lg" : null;
    const value = input ? attr(input, "value") : null;
    const inputAttrs = input ? input.attrs.filter(([n]) => !["type", "class", "autocomplete", "maxlength", "value"].includes(n)) : [];
    const ind = indentOf(el);
    const slots = (fw: Framework, used: Set<string>) => {
      const [group, slot, sep] = fw === "angular"
        ? ["sb-input-otp-group", (i: number) => `<sb-input-otp-slot [index]="${i}" />`, "<sb-input-otp-separator />"]
        : ["InputOTPGroup", (i: number) => (fw === "react" ? `<InputOTPSlot index={${i}} />` : `<InputOTPSlot :index="${i}" />`), "<InputOTPSeparator />"];
      used.add("InputOTPGroup");
      used.add("InputOTPSlot");
      if (groups.length > 1) used.add("InputOTPSeparator");
      let i = 0;
      const parts = groups.map((g) => `${ind}  <${group}>\n${Array.from({ length: g }, () => `${ind}    ${slot(i++)}`).join("\n")}\n${ind}  </${group}>`);
      return `\n${parts.join(`\n${ind}  ${sep}\n`)}\n${ind}`;
    };
    // Angular's inputs for the inner <input>: inputId, aria-label (an aliased input), invalid.
    const ngAttrs = inputAttrs.flatMap(([n, v]): Attr[] =>
      n === "id" ? [["inputId", v]] : n === "aria-invalid" ? (v === "true" ? [["invalid", null]] : []) : [[n, v]]);
    return base("InputOTP", ["otp", "otp-sm", "otp-lg"], {
      props: [...(size ? [["size", size] as [string, string]] : []), ...(value != null ? [["defaultValue", value] as [string, string]] : [])],
      exprProps: [["maxLength", String(length)], ...(pattern ? [["pattern", pattern] as [string, string]] : [])],
      attrs: [...without(el.attrs, "data-bs-otp", "data-bs-groups", "data-bs-type"), ...inputAttrs],
      uses: pattern ? [pattern] : [],
      rawChildren: slots,
      ng: {
        props: [...(size ? [["size", size] as [string, string]] : []), ...(type && OTP_PATTERN_VALUES[type] ? [["pattern", OTP_PATTERN_VALUES[type]] as [string, string]] : []), ...(value != null ? [["value", value] as [string, string]] : [])],
        exprProps: [["maxLength", String(length)]],
        attrs: [...without(el.attrs, "data-bs-otp", "data-bs-groups", "data-bs-type"), ...ngAttrs],
      },
    });
  }

  // ----- Select / Combobox (Bootstrap's combobox: .menu / .menu-item options) -------------
  if (tag === "div" && has("select")) {
    const fam = selectFamily(el);
    const trigger = findAll(el.children, (c) => classesOf(c).includes("combobox-toggle"))[0];
    const name = trigger ? attr(trigger, "data-bs-name") : null;
    const valueEl = trigger ? findAll(trigger.children, (c) => classesOf(c).includes("combobox-value"))[0] : undefined;
    const selected = valueEl && !classesOf(valueEl).includes("combobox-placeholder")
      ? findAll(el.children, (c) => attr(c, "role") === "option" && (classesOf(c).includes("selected") || attr(c, "aria-selected") === "true"))[0]
      : undefined;
    const value = selected ? attr(selected, "data-bs-value") : null;
    const props: [string, string][] = [...(name ? [["name", name] as [string, string]] : []), ...(value != null ? [["defaultValue", value] as [string, string]] : [])];
    return base(fam, ["select"], { props, ng: { props: props.map(([k, v]) => [k === "defaultValue" ? "value" : k, v]) } });
  }
  if (tag === "button" && has("combobox-toggle")) {
    const combo = has("combobox-trigger");
    return base(combo ? "ComboboxTrigger" : "SelectTrigger", ["form-control", "form-control-sm", "combobox-toggle", "select-trigger", "combobox-trigger", "btn", "btn-outline", "btn-sm"], {
      props: has("form-control-sm") || has("btn-sm") ? [["size", "sm"]] : [],
      attrs: without(el.attrs, "type", "data-bs-toggle", "role", "aria-haspopup", "aria-expanded", "data-bs-name"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("combobox-caret")),
    });
  }
  if (has("combobox-value")) {
    const placeholder = has("combobox-placeholder") ? decode(el.children.map((n) => (n.type === "text" ? n.value : "")).join("").trim()) : null;
    return base(`${selectFamily(el)}Value`, ["combobox-value", "combobox-placeholder"], {
      props: placeholder ? [["placeholder", placeholder.replace(/"/g, "&quot;")]] : [],
      children: [],
    });
  }
  if (tag === "div" && has("select-content")) {
    return base(`${selectFamily(el)}Content`, ["menu", "select-content", "combobox-content"], { attrs: without(el.attrs, "role") });
  }
  if (has("combobox-search")) {
    const input = childEls(el).find((c) => c.tag === "input");
    const inputAttrs = input ? input.attrs.filter(([n]) => !["type", "class", "autocomplete"].includes(n)) : [];
    return base("ComboboxInput", ["combobox-search"], {
      attrs: [...without(el.attrs), ...inputAttrs],
      children: [],
      ng: { attrs: [...without(el.attrs), ...inputAttrs.map(([n, v]): Attr => [n === "aria-label" ? "ariaLabel" : n, v])] },
    });
  }
  if (has("combobox-no-results")) return base("ComboboxEmpty", ["combobox-no-results", "d-none"]);
  if (has("combobox-list")) return base("ComboboxList", ["combobox-list"], { attrs: without(el.attrs, "role") });
  if (has("combobox-control")) {
    const props: [string, string][] = [];
    const name = attr(el, "data-bs-name");
    if (name) props.push(["name", name]);
    return base("ComboboxControl", ["combobox-control"], {
      props,
      bools: [
        ...(attr(el, "data-bs-multiple") === "true" ? ["multiple"] : []),
        ...(attr(el, "data-bs-allow-custom") === "true" ? ["allowCustom"] : []),
      ],
      attrs: without(el.attrs, "data-bs-toggle", "data-bs-name", "data-bs-multiple", "data-bs-allow-custom"),
    });
  }
  if (el.tag === "input" && has("combobox-input") && (has("form-ghost") || parentHas("combobox-control"))) {
    return base("ComboboxControlInput", ["form-ghost", "combobox-input"], {
      attrs: without(el.attrs, "type", "autocomplete"),
      children: [],
    });
  }
  if (tag === "div" && isControlList(el)) return base("ComboboxControlList", ["menu"], { attrs: without(el.attrs, "role") });
  if (tag === "button" && has("menu-item") && isControlList(parent)) {
    return base("ComboboxControlItem", ["menu-item", "selected"], {
      props: [["value", attr(el, "data-bs-value") ?? ""]],
      bools: has("selected") ? ["selected"] : [],
      attrs: without(el.attrs, "type", "role", "aria-selected", "data-bs-value"),
    });
  }
  if (has("select-group")) return base(`${selectFamily(el)}Group`, ["select-group"], { attrs: without(el.attrs, "role", "aria-labelledby") });
  if (has("menu-header") && hasAncestor(el, "select-content")) return base(`${selectFamily(el)}Label`, ["menu-header"], { attrs: without(el.attrs, "id") });
  if (tag === "hr" && has("menu-divider") && hasAncestor(el, "select-content")) return base(`${selectFamily(el)}Separator`, ["menu-divider"]);
  if (tag === "button" && has("menu-item") && attr(el, "role") === "option") {
    return base(`${selectFamily(el)}Item`, ["menu-item", "selected"], {
      props: [["value", attr(el, "data-bs-value") ?? ""]],
      attrs: without(el.attrs, "type", "role", "aria-selected", "data-bs-value"),
      children: dropChildren(el.children, (c) => classesOf(c).includes("menu-item-check")),
    });
  }

  // ----- Menus: Dropdown Menu, Context Menu, Menubar ---------------------------------
  if (has("dropdown-menu")) return base(menuPart("DropdownMenu", ""), ["dropdown-menu"]);
  if (has("context-menu")) {
    // The root renders the hidden anchor the menu opens from.
    return base(menuPart("ContextMenu", ""), ["context-menu"], { children: dropChildren(el.children, (c) => classesOf(c).includes("context-menu-anchor")) });
  }
  if (has("context-menu-trigger")) return base(menuPart("ContextMenu", "Trigger"), ["context-menu-trigger"]);
  if (has("menubar")) return base(menuPart("Menubar", ""), ["menubar"]);
  if (has("menubar-menu")) return base(menuPart("Menubar", "Menu"), ["menubar-menu"]);
  if (tag === "button" && has("menubar-trigger")) {
    const builtIn = ["data-bs-toggle", "aria-haspopup", "aria-expanded", ...(attr(el, "data-bs-offset") === "-4,8" ? ["data-bs-offset"] : [])];
    return base(menuPart("Menubar", "Trigger"), ["menubar-trigger"], { attrs: without(el.attrs, "type", ...builtIn), ng: { attrs: without(el.attrs, ...builtIn) } });
  }
  if (tag === "div" && has("menu")) {
    return base(menuPart(menuPrefix(el), parentHas("submenu") ? "SubContent" : "Content"), ["menu"], { attrs: without(el.attrs, "role") });
  }
  if (has("menu-header")) {
    return base(menuPart(menuPrefix(el), "Label"), ["menu-header", "menu-item-inset"], { bools: has("menu-item-inset") ? ["inset"] : [] });
  }
  if (has("submenu")) return base(menuPart(menuPrefix(el), "Sub"), ["submenu"]);
  if (tag === "span" && has("menu-shortcut")) return base(menuPart(menuPrefix(el), "Shortcut"), ["menu-shortcut"]);
  if (tag === "hr" && has("menu-divider")) return base(menuPart(menuPrefix(el), "Separator"), ["menu-divider"]);
  if ((tag === "button" || tag === "a") && has("menu-item")) {
    const prefix = menuPrefix(el);
    const role = attr(el, "role");
    const inset = has("menu-item-inset") ? ["inset"] : [];
    const drop = ["role", "aria-checked", ...(role === "menuitemradio" ? ["value"] : [])];
    const common = {
      attrs: without(el.attrs, "type", ...drop),
      children: dropChildren(el.children, (c) => classesOf(c).includes("menu-item-indicator")),
    };
    const consumed = ["menu-item", "menu-item-inset", "theme-danger"];
    if (parentHas("submenu") && parent && childEls(parent)[0] === el) {
      return base(menuPart(prefix, "SubTrigger"), consumed, { ...common, bools: inset, ng: { attrs: without(el.attrs, ...drop) } });
    }
    if (role === "menuitemcheckbox") {
      const checked = attr(el, "aria-checked") === "true";
      return base(menuPart(prefix, "CheckboxItem"), consumed, { ...common, checked, ng: { attrs: without(el.attrs, ...drop), checked: false, bools: checked ? ["checked"] : [] } });
    }
    if (role === "menuitemradio") {
      return base(menuPart(prefix, "RadioItem"), consumed, { ...common, props: [["value", attr(el, "value") ?? ""]], ng: { attrs: without(el.attrs, ...drop) } });
    }
    return base(menuPart(prefix, "Item"), consumed, {
      ...common,
      props: has("theme-danger") ? [["variant", "destructive"]] : [],
      bools: inset,
      asChild: tag === "a",
      ng: { attrs: without(el.attrs, ...drop) },
    });
  }

  // ----- Navigation Menu ---------------------------------------------------------------
  if (tag === "button" && has("navigation-menu-trigger")) {
    const builtIn = ["data-bs-toggle", "aria-expanded", ...(attr(el, "data-bs-offset") === "0,6" ? ["data-bs-offset"] : [])];
    return base("NavigationMenuTrigger", ["navigation-menu-trigger"], {
      attrs: without(el.attrs, "type", ...builtIn),
      children: dropChildren(el.children, (c) => c.tag === "svg"),
      ng: { attrs: without(el.attrs, ...builtIn) },
    });
  }
  if (tag === "a" && has("navigation-menu-link")) {
    const trigger = has("navigation-menu-trigger");
    const others = cls.filter((c) => !["navigation-menu-link", "navigation-menu-trigger", "active"].includes(c)).join(" ");
    return base("NavigationMenuLink", ["navigation-menu-link", "navigation-menu-trigger", "active", ...(trigger ? cls : [])], {
      bools: has("active") ? ["active"] : [],
      attrs: without(el.attrs, ...(has("active") ? ["aria-current"] : [])),
      exprProps: trigger ? [["className", `navigationMenuTriggerStyle(${others ? `{ className: '${others}' }` : ""})`]] : [],
      vue: { exprProps: trigger ? [["class", `navigationMenuTriggerStyle(${others ? `{ class: '${others}' }` : ""})`]] : [] },
      uses: trigger ? ["navigationMenuTriggerStyle"] : [],
      ng: { exprProps: [], classes: trigger ? cls.filter((c) => !["navigation-menu-link", "active"].includes(c)) : undefined },
    });
  }

  // ----- Popover / Hover Card -------------------------------------------------------------
  if (tag === "div" && has("hover-card")) {
    let style = attr(el, "style") ?? "";
    const exprProps: [string, string][] = [];
    for (const [v, prop] of [["--sb-hover-card-open-delay", "openDelay"], ["--sb-hover-card-close-delay", "closeDelay"]]) {
      const t = takeStyle(style, v);
      if (t.value) exprProps.push([prop, num(t.value)]);
      style = t.rest;
    }
    return base("HoverCard", ["hover-card"], { exprProps, attrs: [...without(el.attrs, "style"), ...styleAttr(style)] });
  }
  const contentOf = (comp: string, consumed: string[], offsetVar: string, builtIn: string[] = []) => {
    const t = takeStyle(attr(el, "style") ?? "", offsetVar);
    const side = attr(el, "data-side");
    const align = attr(el, "data-align");
    return base(comp, consumed, {
      props: [...(side ? [["side", side] as [string, string]] : []), ...(align ? [["align", align] as [string, string]] : [])],
      exprProps: t.value ? [["sideOffset", num(t.value)]] : [],
      attrs: [...without(el.attrs, "id", "popover", "data-side", "data-align", "style", ...builtIn), ...styleAttr(t.rest)],
    });
  };
  if (tag === "div" && has("hover-card-content")) return contentOf("HoverCardContent", ["popover", "hover-card-content"], "--sb-hover-card-offset");
  if (tag === "div" && has("popover") && hasAttr(el, "popover")) return contentOf("PopoverContent", ["popover"], "--sb-popover-offset", ["role"]);

  // ----- Toast -----------------------------------------------------------------------------
  if (has("toast-container")) {
    return base("Toaster", ["toast-container", "toast-container-stacked"], {
      props: [["position", attr(el, "data-position") ?? "static"]],
      bools: has("toast-container-stacked") ? [] : ["expand"],
      attrs: without(el.attrs, "aria-label", "data-position", "aria-live", "aria-relevant"),
    });
  }
  if (has("toast")) {
    const variant = has("theme-success") ? "success" : has("theme-info") ? "info" : has("theme-warning") ? "warning" : has("theme-danger") ? "error" : null;
    return base("Toast", ["toast", "show", "theme-success", "theme-info", "theme-warning", "theme-danger"], {
      props: variant ? [["variant", variant]] : [],
      exprProps: has("show") ? [] : [["open", "false"]],
      attrs: without(el.attrs, "role", "aria-live", "aria-atomic"),
    });
  }

  // ----- Tabs -------------------------------------------------------------------------------
  if (has("tabs")) {
    const active = findAll(el.children, (c) => classesOf(c).includes("nav-link") && classesOf(c).includes("active"))[0];
    const value = active ? attr(active, "data-value") : null;
    const props: [string, string][] = [...(value ? [["defaultValue", value] as [string, string]] : []), ...(has("tabs-vertical") ? [["orientation", "vertical"] as [string, string]] : [])];
    return base("Tabs", ["tabs", "tabs-vertical"], { props, ng: { props: props.map(([k, v]) => [k === "defaultValue" ? "value" : k, v]) } });
  }
  if (tag === "button" && has("nav-link") && parentHas("tabs-list")) {
    return base("TabsTrigger", ["nav-link", "active"], {
      props: [["value", attr(el, "data-value") ?? ""]],
      attrs: el.attrs.filter(([n]) => n === "disabled"),
    });
  }

  // ----- Sidebar ----------------------------------------------------------------------------
  if (tag === "dialog" && has("sidebar")) {
    const inner = childEls(el).find((c) => classesOf(c).includes("sidebar-inner"));
    const props: [string, string][] = [];
    for (const [a, prop, dflt] of [["data-collapsible", "collapsible", "offcanvas"], ["data-variant", "variant", "sidebar"], ["data-side", "side", "left"]]) {
      const v = attr(el, a);
      if (v && v !== dflt) props.push([prop, v]);
    }
    return base("Sidebar", ["sidebar", "md:drawer", "drawer-start", "drawer-end"], {
      props,
      attrs: without(el.attrs, "id", "aria-label", "data-state", "data-collapsible", "data-variant", "data-side", "data-bs-attribute", "data-bs-value"),
      children: inner ? inner.children : el.children,
      // The inner wrapper is built in: its content moves up one level.
      rawChildren: inner ? (fw, used) => serialize(inner.children, fw, used, inner).replace(/\n {2}/g, "\n") : undefined,
    });
  }
  if (has("sidebar-trigger")) return base("SidebarTrigger", ["sidebar-trigger"], { children: [] });
  if (has("sidebar-menu-button")) {
    const title = attr(el, "data-bs-toggle") === "tooltip" ? attr(el, "data-bs-title") : null;
    const size = has("sidebar-menu-button-sm") ? "sm" : has("sidebar-menu-button-lg") ? "lg" : null;
    return base("SidebarMenuButton", ["sidebar-menu-button", "sidebar-menu-button-sm", "sidebar-menu-button-lg", "sidebar-menu-button-outline", "active"], {
      props: [...(has("sidebar-menu-button-outline") ? [["variant", "outline"] as [string, string]] : []), ...(size ? [["size", size] as [string, string]] : []), ...(title ? [["tooltip", title] as [string, string]] : [])],
      bools: has("active") ? ["isActive"] : [],
      attrs: without(el.attrs, "data-bs-toggle", "data-bs-title", "data-bs-placement", "data-bs-custom-class"),
      asChild: tag === "a",
    });
  }
  if (has("sidebar-menu-skeleton")) {
    const icon = childEls(el).some((c) => classesOf(c).includes("sidebar-menu-skeleton-icon"));
    return base("SidebarMenuSkeleton", ["sidebar-menu-skeleton"], { bools: icon ? ["showIcon"] : [], children: [] });
  }
  return null;
}

// ---------------------------------------------------------------------------
// Serializers
// ---------------------------------------------------------------------------

const JSX_ATTRS: Record<string, string> = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", autocomplete: "autoComplete",
  autofocus: "autoFocus", maxlength: "maxLength", minlength: "minLength", crossorigin: "crossOrigin",
  colspan: "colSpan", rowspan: "rowSpan", inputmode: "inputMode", spellcheck: "spellCheck",
  "stroke-width": "strokeWidth", "stroke-linecap": "strokeLinecap", "stroke-linejoin": "strokeLinejoin",
  "fill-rule": "fillRule", "clip-rule": "clipRule",
};

/** React props typed as numbers: colSpan={3}, not colSpan="3". */
const JSX_NUMERIC = new Set(["colSpan", "rowSpan", "tabIndex", "maxLength", "minLength", "rows", "cols", "span", "start"]);

function styleObject(css: string): string {
  const entries = css.split(";").map((d) => d.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(":");
    const prop = d.slice(0, i).trim();
    // Custom properties keep their name (quoted); the rest are camelCased.
    const key = prop.startsWith("--") ? JSON.stringify(prop) : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    return `${key}: ${JSON.stringify(d.slice(i + 1).trim())}`;
  });
  // Custom properties aren't in React's CSSProperties type (shadcn casts the same way).
  return /(^|;)\s*--/.test(css) ? `{{ ${entries.join(", ")} } as React.CSSProperties}` : `{{ ${entries.join(", ")} }}`;
}

function attrString(attrs: Attr[], fw: Framework | "html", formField = false): string {
  const choice = attrs.some(([n, v]) => n === "type" && (v === "radio" || v === "checkbox"));
  return attrs
    .map(([name, value]) => {
      if (fw !== "react") return value === null ? ` ${name}` : ` ${name}="${value}"`;
      if (name === "style" && value !== null) return ` style=${styleObject(value)}`;
      let n = JSX_ATTRS[name] ?? name;
      if (formField && name === "value" && !choice) n = "defaultValue";
      if (formField && name === "checked") n = "defaultChecked";
      if (value !== null && JSX_NUMERIC.has(n) && /^-?\d+$/.test(value)) return ` ${n}={${value}}`;
      return value === null ? ` ${n}` : ` ${n}="${value}"`;
    })
    .join("");
}

const classAttr = (classes: string[]): Attr[] => (classes.length ? [["class", classes.join(" ")]] : []);

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };
/** HTML entities -> characters (for text that moves into a JS string). */
const decode = (s: string) =>
  s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e: string) =>
    e[0] !== "#" ? ENTITIES[e] ?? m : String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)));
/** A JS string literal, preferring plain quotes. */
const jsString = (s: string) => (/^[^"\\\n]*$/.test(s) ? `"${s}"` : /^[^'\\\n]*$/.test(s) ? `'${s}'` : JSON.stringify(s));
/** A JS template literal (keeps line breaks readable). */
const templateLiteral = (s: string) => `\`${s.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${")}\``;

/** JSX text can't hold `{`, `}` or `>`: such text becomes a string expression. */
function jsxText(s: string): string {
  if (!/[{}>]/.test(s)) return s;
  // JSX drops whitespace around line breaks anyway, so keep it outside the expression.
  const [, lead, core, trail] = s.includes("\n") ? s.match(/^(\s*)([\s\S]*?)(\s*)$/)! : ["", "", s, ""];
  return `${lead}{${jsString(decode(core))}}${trail}`;
}

/** Text nodes, escaped for each template syntax (`{` in JSX; `{`, `}`, `@` in Angular; `{{` in Vue). */
function escText(s: string, fw: Framework | "html"): string {
  if (fw === "react") return jsxText(s);
  if (fw === "angular") return s.replace(/[{}@]/g, (c) => ({ "{": "&#123;", "}": "&#125;", "@": "&#64;" })[c]!);
  if (fw === "vue") return s.replace(/\{\{/g, "&#123;&#123;");
  return s;
}

/** Leading whitespace of the line a node starts on (from the text before it). */
function indentAt(nodes: Node[], i: number): string {
  const prev = nodes[i - 1];
  return prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
}
/** Same, for a parsed element (looked up among its parent's children). */
function indentOf(el: El): string {
  const p = PARENT.get(el);
  return p ? indentAt(p.children, p.children.indexOf(el)) : "";
}

/** `const code = \`…\`` declarations for the Vue <script setup> (verbatim <pre> text). */
let VUE_DECLS: string[] = [];
function declareCode(text: string): string {
  const name = VUE_DECLS.length ? `code${VUE_DECLS.length + 1}` : "code";
  VUE_DECLS.push(`const ${name} = ${templateLiteral(text)};`);
  return name;
}


// ---------------------------------------------------------------------------
// Overlays: Bootstrap has no root element. A trigger (`data-bs-toggle` + `data-bs-target`)
// and its target (`<dialog id>`) become one root component (<Dialog>…</Dialog>), and
// triggers / close buttons compose with Button (React asChild, Vue `as`, Angular directive).
// ---------------------------------------------------------------------------

interface Family {
  root: string;
  module: string;
  ngRoot: string;
  trigger: string;
  close: string;
  /** Props on the root, from the target's classes. */
  rootProps?: (target: El) => [string, string][];
}

const FAMILIES: Record<string, Family> = {
  AlertDialog: { root: "AlertDialog", module: "alert-dialog", ngRoot: "sb-alert-dialog", trigger: "AlertDialogTrigger", close: "AlertDialogCancel" },
  Dialog: { root: "Dialog", module: "dialog", ngRoot: "sb-dialog", trigger: "DialogTrigger", close: "DialogClose" },
  Sheet: { root: "Sheet", module: "sheet", ngRoot: "sb-sheet", trigger: "SheetTrigger", close: "SheetClose" },
  Drawer: {
    root: "Drawer", module: "drawer", ngRoot: "sb-drawer", trigger: "DrawerTrigger", close: "DrawerClose",
    rootProps: (t) => {
      const c = classesOf(t);
      const d = c.includes("drawer-top") ? "top" : c.includes("drawer-start") ? "left" : c.includes("drawer-end") ? "right" : null;
      return d ? [["direction", d]] : [];
    },
  },
};
for (const f of Object.values(FAMILIES)) {
  COMPONENTS[f.root] ??= { module: f.module, angular: { element: f.ngRoot }, angularImport: `Sb${f.root}` };
  COMPONENTS[f.trigger] ??= { module: f.module, angular: { directive: `sb${f.trigger}` }, angularImport: `Sb${f.trigger}` };
  COMPONENTS[f.close] ??= { module: f.module, angular: { directive: `sb${f.close}` }, angularImport: `Sb${f.close}` };
}
COMPONENTS.AlertDialogAction ??= { module: "alert-dialog", angular: { directive: "sbAlertDialogAction" }, angularImport: "SbAlertDialogAction" };

/** Family of an overlay target, from its classes. */
function familyOf(el: El): Family | null {
  const c = classesOf(el);
  if (c.includes("alert-dialog")) return FAMILIES.AlertDialog;
  if (c.includes("sheet")) return FAMILIES.Sheet;
  if (c.includes("drawer")) return FAMILIES.Drawer;
  if (c.includes("dialog")) return FAMILIES.Dialog;
  return null;
}
/** Nearest overlay family around an element (for close buttons and parts). */
function familyAround(el: El): Family | null {
  for (let p = PARENT.get(el); p; p = PARENT.get(p)) {
    if (p.tag === "dialog") return familyOf(p);
  }
  return null;
}

const OVERLAY_TOGGLES = new Set(["dialog", "drawer"]);
/** Synthetic root wrapping trigger + target; carries the family, root props and indentation. */
const OVERLAY = new WeakMap<El, { family: Family; props: [string, string][]; indent: string }>();
/** Triggers and close buttons, with the component they become. */
const COMPOSED = new WeakMap<El, string>();
/** Attributes the overlay components render themselves. */
const OVERLAY_ATTRS = ["data-bs-toggle", "data-bs-target", "data-bs-dismiss", "aria-haspopup", "aria-controls", "aria-expanded", "popovertarget"];
/** Classes the composed trigger parts add themselves. */
const COMPOSED_CLASSES = ["hover-card-trigger"];

function groupOverlays(nodes: Node[]): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    const toggle = isEl(n) ? attr(n, "data-bs-toggle") : null;
    const target = isEl(n) ? attr(n, "data-bs-target") : null;
    if (isEl(n) && toggle && OVERLAY_TOGGLES.has(toggle) && target?.startsWith("#")) {
      let j = i + 1;
      while (j < nodes.length && nodes[j].type === "text" && !(nodes[j] as { value: string }).value.trim()) j++;
      const t = nodes[j];
      const family = t && isEl(t) && attr(t, "id") === target.slice(1) ? familyOf(t) : null;
      if (family && t && isEl(t)) {
        const prev = out[out.length - 1];
        const indent = prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
        const root: El = { type: "el", tag: "#overlay", attrs: [], children: nodes.slice(i, j + 1) };
        OVERLAY.set(root, { family, props: family.rootProps?.(t) ?? [], indent });
        COMPOSED.set(n, family.trigger);
        out.push(root);
        i = j;
        continue;
      }
    }
    out.push(n);
  }
  return out;
}

/** Close buttons inside an overlay become its Close part (Alert Dialog: Cancel / Action). */
function closeComponent(node: El): string | null {
  const dismiss = attr(node, "data-bs-dismiss");
  if (!dismiss || !OVERLAY_TOGGLES.has(dismiss) || classesOf(node).includes("btn-close")) return null;
  const family = familyAround(node);
  if (!family || family === FAMILIES.AlertDialog) return null;
  return family.close;
}

/** Trigger-like parts that compose with the element they're on (usually a Button). */
function composedPart(node: El): string | null {
  const toggle = attr(node, "data-bs-toggle");
  const parent = PARENT.get(node);
  if (toggle === "collapse" && hasAncestor(node, "collapsible")) return "CollapsibleTrigger";
  if (toggle === "menu" && parent && classesOf(parent).includes("dropdown-menu")) return "DropdownMenuTrigger";
  if (classesOf(node).includes("hover-card-trigger")) return "HoverCardTrigger";
  return closeComponent(node);
}

/** Vue triggers that render an <a> by default (no `as="a"` needed). */
const VUE_ANCHOR_PARTS = new Set(["HoverCardTrigger"]);

/** <XTrigger asChild><Button …>, <XTrigger :as="Button" …>, <button sbButton … sbXTrigger>. */
function composed(node: El, comp: string, fw: Framework, used: Set<string>, parent: El | null): string {
  used.add(comp);
  const attrs0 = node.attrs.filter(([n]) => !OVERLAY_ATTRS.includes(n)).map(([n, v]): Attr =>
    [n, n === "class" && v ? v.split(/\s+/).filter((c) => !COMPOSED_CLASSES.includes(c)).join(" ") : v]);
  const clean: El = { ...node, attrs: attrs0.filter(([n, v]) => !(n === "class" && !v)) };
  PARENT.set(clean, PARENT.get(node) ?? null);
  const inner = map(clean, parent);
  if (!inner || inner.comp !== "Button") {
    // Not a button: the part renders a <button type="button"> itself, or (React asChild / Vue `as`) the element.
    const attrs = attrString(fw === "angular" || node.tag !== "button" ? clean.attrs : without(clean.attrs, "type").concat(clean.attrs.filter(([n]) => n === "class")), fw);
    const children = serialize(clean.children, fw, used, node);
    if (fw === "angular") return `<${node.tag} ${COMPONENTS[comp].angular && "directive" in COMPONENTS[comp].angular ? (COMPONENTS[comp].angular as { directive: string }).directive : ""}${attrs}>${children}</${node.tag}>`;
    if (node.tag !== "button" && fw === "react") return `<${comp} asChild><${node.tag}${attrs}>${children}</${node.tag}></${comp}>`;
    if (node.tag !== "button") return `<${comp} as="${node.tag}"${attrs}>${children}</${comp}>`;
    return `<${comp}${attrs}>${children}</${comp}>`;
  }
  if (fw === "react") {
    used.add("Button");
    return `<${comp} asChild>${componentElement(inner, "react", used, clean)}</${comp}>`;
  }
  if (fw === "vue" && inner.asChild) {
    // A link styled as a button: the part renders the <a>, buttonVariants() gives the classes.
    used.add("buttonVariants");
    const args = inner.props.map(([k, v]) => `${k}: '${v}'`);
    if (inner.classes.length) args.push(`class: '${inner.classes.join(" ")}'`);
    const as = VUE_ANCHOR_PARTS.has(comp) ? "" : ` as="a"`;
    const children = serialize(inner.children, "vue", used, clean);
    return `<${comp}${as}${attrString(inner.attrs, "vue")} :class="buttonVariants(${args.length ? `{ ${args.join(", ")} }` : ""})">${children}</${comp}>`;
  }
  used.add("Button");
  if (fw === "vue") {
    const b = componentElement(inner, "vue", used, clean);
    return b.replace(/^<Button\b/, `<${comp} :as="Button"`).replace(/<\/Button>$/, `</${comp}>`);
  }
  const directive = (COMPONENTS[comp].angular as { directive: string }).directive;
  return angularElement(inner, used, clean).replace(/^(<\w+ sbButton)/, `$1 ${directive}`);
}

function overlayRoot(root: El, fw: Framework, used: Set<string>, parent: El | null): string {
  const { family, props, indent } = OVERLAY.get(root)!;
  used.add(family.root);
  // The children are the trigger and its target, already grouped: don't group them again.
  const inner = serialize(root.children, fw, used, parent, false).replace(/\n/g, "\n  ");
  const p = props.map(([k, v]) => ` ${k}="${v}"`).join("");
  const tag = fw === "angular" ? family.ngRoot : family.root;
  return `<${tag}${p}>\n${indent}  ${inner}\n${indent}</${tag}>`;
}

// ---------------------------------------------------------------------------
// Wrappers: components with no element of their own in the markup (a Popover around its
// trigger + content, a radio group around a run of radio items, a DropdownMenu around a
// bare trigger + menu) wrap a run of siblings in a synthetic element.
// ---------------------------------------------------------------------------

const WRAPS = new WeakMap<El, { mapped: Mapped; indent: string }>();

function wrapRun(out: Node[], run: Node[], mapped: Omit<Mapped, "children" | "attrs" | "classes" | "asChild" | "checked">): El {
  const prev = out[out.length - 1];
  const indent = prev && prev.type === "text" ? (prev.value.match(/[^\S\n]*$/)?.[0] ?? "") : "";
  const root: El = { type: "el", tag: "#wrap", attrs: [], children: run };
  const first = run.find(isEl);
  PARENT.set(root, first ? PARENT.get(first) ?? null : null);
  WRAPS.set(root, { mapped: { attrs: [], classes: [], children: [], asChild: false, checked: false, ...mapped }, indent });
  return root;
}

/** Index of the next element after i, skipping whitespace text (-1 if something else comes first). */
function nextEl(nodes: Node[], i: number): number {
  let j = i + 1;
  while (j < nodes.length && nodes[j].type === "text" && !(nodes[j] as { value: string }).value.trim()) j++;
  return j < nodes.length && isEl(nodes[j]) ? j : -1;
}

const MENU_ROOTS = ["dropdown-menu", "context-menu", "menubar", "navigation-menu", "select"];

function groupParts(nodes: Node[]): Node[] {
  const out: Node[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (!isEl(n)) {
      out.push(n);
      continue;
    }
    // A run of menu radio items -> <XRadioGroup defaultValue="(the checked one)">.
    if (n.tag === "button" && attr(n, "role") === "menuitemradio") {
      let last = i;
      for (let j = nextEl(nodes, i); j > 0 && attr(nodes[j] as El, "role") === "menuitemradio"; j = nextEl(nodes, j)) last = j;
      const run = nodes.slice(i, last + 1);
      const checked = run.filter(isEl).find((r) => attr(r, "aria-checked") === "true");
      const value = checked ? attr(checked, "value") ?? "" : null;
      const comp = menuPart(menuPrefix(n), "RadioGroup");
      out.push(wrapRun(out, run, { comp, tag: "ng-container", props: value !== null ? [["defaultValue", value]] : [], ng: { props: value !== null ? [["value", value]] : [] } }));
      i = last;
      continue;
    }
    // Native popover: trigger[popovertarget=id] + the next sibling div.popover#id -> <Popover>.
    const target = attr(n, "popovertarget");
    const j = nextEl(nodes, i);
    const t = j > 0 ? (nodes[j] as El) : null;
    if (target && t && attr(t, "id") === target && hasAttr(t, "popover")) {
      COMPOSED.set(n, "PopoverTrigger");
      out.push(wrapRun(out, nodes.slice(i, j + 1), { comp: "Popover", tag: "div", props: [] }));
      i = j;
      continue;
    }
    // A menu trigger + .menu with no root around them (e.g. in a breadcrumb) -> <DropdownMenu>.
    if (attr(n, "data-bs-toggle") === "menu" && t && classesOf(t).includes("menu") && !hasAttr(n, "role")) {
      const p = PARENT.get(n);
      const rooted = p && (MENU_ROOTS.some((c) => classesOf(p).includes(c)) || classesOf(p).includes("submenu") || classesOf(p).includes("menubar-menu") || classesOf(p).includes("navigation-menu-item"));
      if (!rooted) {
        COMPOSED.set(n, "DropdownMenuTrigger");
        out.push(wrapRun(out, nodes.slice(i, j + 1), { comp: "DropdownMenu", tag: "div", props: [] }));
        i = j;
        continue;
      }
    }
    out.push(n);
  }
  return out;
}

function wrapped(node: El, fw: Framework, used: Set<string>, parent: El | null): string {
  const { mapped, indent } = WRAPS.get(node)!;
  const m: Mapped = {
    ...mapped,
    // The run is grouped already: don't group it again.
    rawChildren: (f, u) => `\n${indent}  ${serialize(node.children, f, u, parent, false).replace(/\n/g, "\n  ")}\n${indent}`,
  };
  used.add(m.comp);
  return fw === "angular" ? angularElement(m, used, node) : componentElement(m, fw, used, node);
}

// Tooltip: Bootstrap's data-bs-toggle="tooltip" on the trigger itself.
const TOOLTIP_ATTRS = ["data-bs-toggle", "data-bs-title", "data-bs-placement"];

/** <Tooltip><TooltipTrigger asChild>…</TooltipTrigger><TooltipContent>…</TooltipContent></Tooltip> */
function tooltip(node: El, fw: "react" | "vue", used: Set<string>, parent: El | null, ind: string): string {
  const title = attr(node, "data-bs-title") ?? "";
  const side = attr(node, "data-bs-placement");
  const clean: El = { ...node, attrs: node.attrs.filter(([n]) => !TOOLTIP_ATTRS.includes(n)) };
  PARENT.set(clean, PARENT.get(node) ?? null);
  used.add("Tooltip");
  used.add("TooltipContent");
  const trigger = composed(clean, "TooltipTrigger", fw, used, parent).replace(/\n/g, "\n  ");
  const content = `<TooltipContent${side && side !== "top" ? ` side="${side}"` : ""}>${escText(title, fw)}</TooltipContent>`;
  return `<Tooltip>\n${ind}  ${trigger}\n${ind}  ${content}\n${ind}</Tooltip>`;
}

/** Angular: the trigger keeps its element and takes the sbTooltip directive. */
function angularTooltip(node: El, used: Set<string>): El {
  used.add("Tooltip");
  const side = attr(node, "data-bs-placement");
  const el: El = {
    ...node,
    attrs: [...node.attrs.filter(([n]) => !TOOLTIP_ATTRS.includes(n)), ["sbTooltip", attr(node, "data-bs-title") ?? ""], ...(side && side !== "top" ? [["sbTooltipSide", side] as Attr] : [])],
  };
  PARENT.set(el, PARENT.get(node) ?? null);
  return el;
}

function serialize(nodes: Node[], fw: Framework, used: Set<string>, parent: El | null = null, group = true): string {
  const list = group ? groupParts(groupOverlays(nodes)) : nodes;
  return list
    .map((n, i) => {
      if (n.type === "text") return escText(n.value, fw);
      if (n.type === "comment") return fw === "react" ? `{/*${n.value}*/}` : `<!--${n.value}-->`;
      if (OVERLAY.has(n)) return overlayRoot(n, fw, used, parent);
      if (WRAPS.has(n)) return wrapped(n, fw, used, parent);
      let node = n;
      if (attr(node, "data-bs-toggle") === "tooltip" && !hasTooltipProp(node)) {
        if (fw !== "angular") return tooltip(node, fw, used, parent, indentAt(list, i));
        node = angularTooltip(node, used);
      }
      const comp = COMPOSED.get(node) ?? composedPart(node);
      if (comp) return composed(node, comp, fw, used, parent);
      const m = map(node, parent);
      if (!m || (fw === "angular" && "plain" in COMPONENTS[m.comp].angular)) {
        if (m && fw !== "angular") used.add(m.comp);
        const formField = ["input", "select", "textarea"].includes(node.tag);
        const attrs = attrString(node.attrs, fw, formField);
        const isVoid = VOID.has(node.tag.toLowerCase());
        if (isVoid) return fw === "react" ? `<${node.tag}${attrs} />` : `<${node.tag}${attrs}>`;
        return `<${node.tag}${attrs}>${serialize(node.children, fw, used, node)}</${node.tag}>`;
      }
      used.add(m.comp);
      if (fw !== "angular") for (const u of m.uses ?? []) used.add(u);
      return fw === "angular" ? angularElement(m, used, node) : componentElement(m, fw, used, node);
    })
    .join("");
}

/** Sidebar menu buttons take their tooltip as a prop instead. */
const hasTooltipProp = (el: El) => classesOf(el).includes("sidebar-menu-button");

function kebab(s: string): string {
  return s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

function componentElement(m: Mapped, fw: "react" | "vue", used: Set<string>, node: El): string {
  const name = (k: string) => (fw === "vue" ? kebab(k) : k);
  const props = m.props.map(([k, v]) => ` ${name(k)}="${v}"`).join("");
  const exprList = [...((fw === "vue" ? m.vue?.exprProps : undefined) ?? m.exprProps ?? [])];
  if (m.codeText !== undefined && fw === "vue") exprList.push(["code", declareCode(m.codeText)]);
  // Vue expressions sit inside a double-quoted attribute, so string literals use single quotes.
  const exprs = exprList.map(([k, v]) => (fw === "react" ? ` ${k}={${v}}` : ` :${kebab(k)}="${v.replace(/"/g, "'")}"`)).join("");
  const bools = (m.bools ?? []).map((b) => ` ${name(b)}`).join("");
  const checked = m.checked ? (fw === "react" ? " defaultChecked" : " default-checked") : "";
  const text = m.children.length === 1 && m.children[0].type === "text" ? m.children[0].value : null;
  const children = m.rawChildren ? m.rawChildren(fw, used)
    : m.codeText !== undefined ? (fw === "react" ? `{${templateLiteral(m.codeText)}}` : "")
    // Vue condenses runs of spaces in text: a code line's indentation goes in a string.
    : fw === "vue" && m.comp === "CodeBlockLine" && text !== null && /^\s|\s\s/.test(text) && !text.includes("}}") ? `{{ ${jsString(decode(text))} }}`
    : serialize(m.children, fw, used, node);
  if (m.asChild && fw === "react") {
    // <Button asChild><a href="…">…</a></Button>
    const inner = `<${m.tag}${attrString([...classAttr(m.classes), ...m.attrs], fw)}>${children}</${m.tag}>`;
    return `<${m.comp}${props}${exprs}${bools} asChild>${inner}</${m.comp}>`;
  }
  const as = m.asChild ? ` as="${m.tag}"` : "";
  // An initial value is defaultValue in React (a bare `value` makes the field read-only without onChange).
  const formField = ["Input", "Textarea", "NativeSelect", "CommandInput", "DatePicker"].includes(m.comp);
  // Vue's Input, Textarea and DatePicker bind the value themselves, so an initial value is default-value.
  const vueDefault = fw === "vue" && ["Input", "Textarea", "DatePicker"].includes(m.comp);
  const ownAttrs: Attr[] = vueDefault ? m.attrs.map(([n, v]) => [n === "value" ? "default-value" : n, v]) : m.attrs;
  const attrs = attrString([...classAttr(m.classes), ...ownAttrs], fw, formField);
  const open = `<${m.comp}${props}${exprs}${as}${attrs}${bools}${checked}`;
  return m.children.length || children.trim() ? `${open}>${children}</${m.comp}>` : `${open} />`;
}

function angularElement(m: Mapped, used: Set<string>, node: El): string {
  const info = COMPONENTS[m.comp];
  const props = (m.ng?.props ?? m.props).map(([k, v]) => ` ${k}="${v}"`).join("");
  const exprs = (m.ng?.exprProps ?? m.exprProps ?? []).map(([k, v]) => ` [${k === "defaultValue" ? "value" : k}]="${v.replace(/"/g, "'")}"`).join("");
  const bools = (m.ng?.bools ?? m.bools ?? []).map((b) => ` [${b === "defaultPressed" ? "pressed" : b}]="true"`).join("");
  const attrs0 = m.ng?.attrs ?? m.attrs;
  const classes = m.ng?.classes ?? m.classes;
  const children = m.rawChildren ? m.rawChildren("angular", used)
    : m.codeText !== undefined ? escText(m.codeText.replace(/&/g, "&amp;").replace(/</g, "&lt;"), "angular")
    : serialize(m.ng?.children ?? m.children, "angular", used, node);
  const directive = m.ngDirective ?? ("directive" in info.angular ? info.angular.directive : null);
  if (directive) {
    const typeAttr: Attr[] = m.comp === "Checkbox" ? [["type", "checkbox"]] : [];
    const attrs = attrString([...typeAttr, ...classAttr(classes), ...attrs0], "angular");
    const checked = (m.ng?.checked ?? m.checked) ? " checked" : "";
    // Some Angular parts sit on another element than the HTML (Trace's Collapsible: div / button, not details / summary).
    const ngTag = m.ng?.tag ?? m.tag;
    const open = `<${ngTag} ${directive}${props}${exprs}${attrs}${bools}${checked}>`;
    return VOID.has(ngTag) ? open : `${open}${children}</${ngTag}>`;
  }
  const tag = "element" in info.angular ? info.angular.element : m.tag;
  if (m.comp === "Switch" || m.comp === "Slider") {
    // Inner-input attributes become component inputs.
    const renamed: Attr[] = attrs0.map(([n, v]) => [n === "id" ? "inputId" : n, v]);
    const checked = m.checked ? ` [checked]="true"` : "";
    return `<${tag}${props}${exprs}${attrString([...classAttr(m.classes), ...renamed], "angular")}${bools}${checked} />`;
  }
  return `<${tag}${props}${exprs}${attrString([...classAttr(m.classes), ...attrs0], "angular")}${bools}>${children}</${tag}>`;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface FrameworkSnippets {
  react: string;
  vue: string;
  angular: string;
  /** Component names used, e.g. ["Button", "Card", …]. */
  components: string[];
  /** The pieces, for embedding in a larger file. */
  parts: {
    reactImports: string[];
    reactMarkup: string;
    vueImports: string[];
    vueMarkup: string;
    angularImports: string[];
    angularNames: string[];
    angularMarkup: string;
  };
}

function importLines(used: Set<string>, fw: Framework): string[] {
  const byModule = new Map<string, string[]>();
  for (const comp of Object.keys(COMPONENTS)) {
    if (!used.has(comp)) continue;
    const info = COMPONENTS[comp];
    if (fw === "angular" && !info.angularImport) continue;
    const mod = fw === "angular" ? info.ngModule ?? info.module : info.module;
    const names = byModule.get(mod) ?? [];
    if (!names.includes(fw === "angular" ? info.angularImport : comp)) names.push(fw === "angular" ? info.angularImport : comp);
    byModule.set(mod, names);
  }
  // Names sorted as in shadcn's docs (Card, CardContent, CardHeader …).
  return [...byModule].map(([mod, names]) =>
    fw === "angular"
      ? `import { ${names.sort().join(", ")} } from "./ui/${mod}";`
      : `import { ${names.sort().join(", ")} } from "@/components/ui/${mod}";`,
  );
}

const indent = (s: string, n: number) => s.split("\n").map((l) => (l.trim() ? " ".repeat(n) + l : l)).join("\n");

/** Component usage for each framework, with imports. */
export function toFrameworks(html: string): FrameworkSnippets {
  const tree = parse(html.trim());
  const reactUsed = new Set<string>();
  const react = serialize(tree, "react", reactUsed);
  const vueUsed = new Set<string>();
  VUE_DECLS = [];
  const vue = serialize(tree, "vue", vueUsed);
  const vueDecls = VUE_DECLS.length ? `\n${VUE_DECLS.join("\n")}\n` : "";
  const ngUsed = new Set<string>();
  const angular = serialize(tree, "angular", ngUsed);

  const reactImports = importLines(reactUsed, "react");
  const vueImports = importLines(vueUsed, "vue");
  const ngImports = importLines(ngUsed, "angular");
  const ngNames = ngImports.flatMap((l) => l.match(/\{ (.*) \}/)![1].split(", "));

  return {
    react: reactImports.length ? `${reactImports.join("\n")}\n\n${react}` : react,
    vue: vueImports.length
      ? `<script setup lang="ts">\n${vueImports.join("\n")}\n${vueDecls}</script>\n\n<template>\n${indent(vue, 2)}\n</template>`
      : `<template>\n${indent(vue, 2)}\n</template>`,
    angular: ngImports.length
      ? `<!-- In the component's .ts file:\n${ngImports.map((l) => `     ${l}`).join("\n")}\n     @Component({ imports: [${ngNames.join(", ")}], … }) -->\n${angular}`
      : angular,
    components: Object.keys(COMPONENTS).filter((c) => reactUsed.has(c)),
    parts: {
      reactImports,
      reactMarkup: react,
      vueImports,
      vueMarkup: vue,
      angularImports: ngImports,
      angularNames: ngNames,
      angularMarkup: angular,
    },
  };
}

/** Just the markup, no imports (for short inline usage like tables). */
export function usageOnly(html: string, fw: Framework): string {
  return serialize(parse(html.trim()), fw, new Set(), null);
}

/** Registry components (by module name, e.g. "input") that the markup uses. */
export function componentsIn(html: string): string[] {
  const used = new Set<string>();
  serialize(parse(html.trim()), "react", used, null);
  return [...new Set([...used].map((c) => COMPONENTS[c].module))];
}

/** Plain JSX (no component mapping), for snippets that aren't component examples. */
export function htmlToJsx(html: string): string {
  const plain = (nodes: Node[]): string =>
    nodes
      .map((n) => {
        if (n.type === "text") return jsxText(n.value);
        if (n.type === "comment") return `{/*${n.value}*/}`;
        const attrs = attrString(n.attrs, "react", ["input", "select", "textarea"].includes(n.tag));
        return VOID.has(n.tag.toLowerCase()) ? `<${n.tag}${attrs} />` : `<${n.tag}${attrs}>${plain(n.children)}</${n.tag}>`;
      })
      .join("");
  return plain(parse(html.trim()));
}
