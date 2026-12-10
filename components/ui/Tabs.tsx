"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  IndexTab,
  indexTabBg,
  type IndexTabColor,
  type IndexTabOrientation,
} from "@/components/ui/IndexTab";

/*
 * Tabs (task 2.8): WAI-ARIA tabs built from binder IndexTabs over one sheet.
 *
 *   <Tabs
 *     label="מה קרה?"
 *     items={[{ id: "battery", label: "לא מתניע", content: <…/>, color: "signal" }]}
 *     allowEmpty            // nothing selected until the visitor picks
 *     activation="manual"
 *   />
 *
 * Keyboard (focus on a tab):
 *   horizontal  ArrowRight / ArrowLeft follow the reading direction: in RTL
 *               ArrowLeft goes to the NEXT tab. Wraps around.
 *   vertical    ArrowDown = next, ArrowUp = previous.
 *   Home / End  first / last tab.
 *   auto        moving focus selects the tab.
 *   manual      arrows only move focus; Enter / Space selects.
 * Roving tabindex: only the selected tab (or the first, if none) is in the
 * tab order; Tab moves on into the panel.
 *
 * State: uncontrolled (`defaultValue`) or controlled (`value` +
 * `onValueChange`). `allowEmpty` (or value/defaultValue null) starts with no
 * tab selected; the sheet then stays closed until a choice is made.
 *
 * All panels stay in the DOM (hidden), so aria-controls always resolves and
 * the text is indexable. A newly shown panel slides in with @starting-style
 * (CSS transition on translate/opacity; opacity only under reduced motion).
 */

export type TabItem = {
  id: string;
  label: ReactNode;
  content: ReactNode;
  /** Tab paper colour (never volt). Falls back to Tabs' `color`. */
  color?: IndexTabColor;
  disabled?: boolean;
};

export type TabsProps = {
  items: TabItem[];
  /** Controlled selection (null = nothing selected). */
  value?: string | null;
  /** Initial selection when uncontrolled. Default: first tab, or none with allowEmpty. */
  defaultValue?: string | null;
  onValueChange?: (id: string) => void;
  /** Start with no tab selected (the home "מה קרה?" picker). Default false. */
  allowEmpty?: boolean;
  /** Default "auto". */
  activation?: "auto" | "manual";
  /** Default "horizontal". Vertical tabs stick out of the sheet's start edge. */
  orientation?: IndexTabOrientation;
  /** Horizontal only. wrap (default): tabs flow onto more rows; scroll: one row that scrolls sideways. */
  overflow?: "wrap" | "scroll";
  /** Default colour for items without their own. Default "kraft". */
  color?: IndexTabColor;
  /** Accessible name of the tab list (use this or `labelledBy`). */
  label?: string;
  /** id of a visible heading that names the tab list. */
  labelledBy?: string;
  className?: string;
  /** Extra classes for the sheet that holds the panels. */
  sheetClassName?: string;
};

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* Colour band on the sheet edge the active tab joins. */
const bandPos: Record<IndexTabOrientation, string> = {
  horizontal: "inset-x-0 top-0 h-3",
  vertical: "inset-y-0 start-0 w-3",
};

export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  allowEmpty = false,
  activation = "auto",
  orientation = "horizontal",
  overflow = "wrap",
  color = "kraft",
  label,
  labelledBy,
  className,
  sheetClassName,
}: TabsProps) {
  const baseId = useId();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());

  const enabled = items.filter((item) => !item.disabled);
  const fallback = allowEmpty ? null : (enabled[0]?.id ?? null);

  const [internal, setInternal] = useState<string | null>(
    defaultValue !== undefined ? defaultValue : fallback,
  );
  const controlled = value !== undefined;
  const selected = controlled ? value : internal;
  const selectedItem = items.find((item) => item.id === selected && !item.disabled) ?? null;

  // The one tab in the tab order.
  const tabbableId = selectedItem?.id ?? enabled[0]?.id;

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  function select(id: string) {
    if (id === selected) return;
    if (!controlled) setInternal(id);
    onValueChange?.(id);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const horizontal = orientation === "horizontal";
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
    const current = enabled.findIndex((item) => item.id === id);
    if (current === -1) return;

    let next: number | null = null;
    switch (event.key) {
      case "ArrowRight":
        if (horizontal) next = current + (rtl ? -1 : 1);
        break;
      case "ArrowLeft":
        if (horizontal) next = current + (rtl ? 1 : -1);
        break;
      case "ArrowDown":
        if (!horizontal) next = current + 1;
        break;
      case "ArrowUp":
        if (!horizontal) next = current - 1;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = enabled.length - 1;
        break;
    }
    if (next === null) return;

    event.preventDefault();
    const target = enabled[(next + enabled.length) % enabled.length];
    tabRefs.current.get(target.id)?.focus();
    if (activation === "auto") select(target.id);
  }

  const horizontal = orientation === "horizontal";
  const open = selectedItem !== null;
  const sheetColor = selectedItem?.color ?? color;

  return (
    <div className={cx(horizontal ? "flex flex-col" : "flex flex-row items-start", className)}>
      <div
        role="tablist"
        aria-label={labelledBy ? undefined : label}
        aria-labelledby={labelledBy}
        aria-orientation={orientation}
        className={cx(
          "flex",
          horizontal
            ? cx(
                "items-end gap-x-1 px-3 pt-3 pb-2",
                overflow === "scroll"
                  ? "[scrollbar-width:none] overflow-x-auto overscroll-x-contain"
                  : "flex-wrap gap-y-1",
                // Tuck the bottom of the tabs under the sheet.
                open && "-mb-4",
              )
            : cx("w-max max-w-1/2 shrink-0 flex-col gap-1 py-3 ps-3 pe-2", open && "-me-4"),
        )}
      >
        {items.map((item) => {
          const isSelected = item.id === selectedItem?.id;
          return (
            <IndexTab
              key={item.id}
              ref={(node: HTMLButtonElement | null) => {
                if (node) tabRefs.current.set(item.id, node);
                else tabRefs.current.delete(item.id);
              }}
              id={tabId(item.id)}
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId(item.id)}
              tabIndex={item.id === tabbableId ? 0 : -1}
              disabled={item.disabled}
              active={isSelected}
              color={item.color ?? color}
              orientation={orientation}
              onClick={() => select(item.id)}
              onKeyDown={(event) => onKeyDown(event, item.id)}
              className={cx(overflow === "scroll" && horizontal && "snap-start")}
            >
              {item.label}
            </IndexTab>
          );
        })}
      </div>

      {/* The sheet: one page of the binder; the active tab joins its colour band. */}
      <div
        hidden={!open}
        className={cx(
          "relative min-w-0 bg-paper shadow-lift-2 rule",
          horizontal ? "px-5 pt-7 pb-6 md:px-7" : "flex-1 py-6 ps-7 pe-5",
          "transition-[opacity,translate] duration-enter ease-paper starting:opacity-0",
          horizontal
            ? "motion-safe:starting:-translate-y-2"
            : "motion-safe:ltr:starting:-translate-x-2 motion-safe:rtl:starting:translate-x-2",
          sheetClassName,
        )}
      >
        <span
          aria-hidden
          className={cx("absolute", bandPos[orientation], indexTabBg[sheetColor])}
        />
        {items.map((item) => (
          <div
            key={item.id}
            id={panelId(item.id)}
            role="tabpanel"
            aria-labelledby={tabId(item.id)}
            tabIndex={0}
            hidden={item.id !== selectedItem?.id}
            className={cx(
              "relative origin-top",
              "transition-[opacity,translate,rotate] duration-enter ease-paper starting:opacity-0",
              "motion-safe:starting:-translate-y-3 motion-safe:starting:-rotate-tilt-1",
            )}
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
