"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Category } from "@/models";
import { formatNumber } from "@/lib/format";

const CATEGORY_PREVIEW = 5;

export type ProductCategoryTreeNode = Category & { children: Category[] };

export function ProductCategoryTree({
  tree,
  activeCategory,
  activeSubcategory,
  onSelect,
}: {
  tree: ProductCategoryTreeNode[];
  activeCategory: string;
  activeSubcategory: string;
  onSelect: (category: string, subcategory: string) => void;
}) {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!activeCategory) return;
    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const root of tree) {
        if (root.slug === activeCategory || root.children.some((c) => c.id === activeSubcategory)) {
          next[root.id] = true;
        }
      }
      return next;
    });
  }, [activeCategory, activeSubcategory, tree]);

  function toggle(id: string) {
    setOpenGroups((prev) => ({ ...prev, [id]: !(prev[id] ?? false) }));
  }

  const allActive = !activeCategory && !activeSubcategory;

  const hiddenCount = Math.max(0, tree.length - CATEGORY_PREVIEW);

  useEffect(() => {
    if (!activeCategory && !activeSubcategory) return;
    const hidden = tree.slice(CATEGORY_PREVIEW);
    const selectedHidden = hidden.some(
      (root) =>
        root.slug === activeCategory || root.children.some((child) => child.id === activeSubcategory),
    );
    if (selectedHidden) setShowAll(true);
  }, [activeCategory, activeSubcategory, tree]);

  const visibleTree = showAll ? tree : tree.slice(0, CATEGORY_PREVIEW);

  return (
    <ul className="space-y-1" role="tree">
      <li className="list-none">
        <button
          type="button"
          onClick={() => onSelect("", "")}
          className={cn(
            "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition",
            allActive
              ? "bg-gold/12 font-medium text-gold-deep dark:text-gold-soft"
              : "hover:bg-[var(--surface-2)]",
          )}
        >
          <span>همه محصولات</span>
        </button>
      </li>
      {visibleTree.map((root) => {
        const hasChildren = root.children.length > 0;
        const open = openGroups[root.id] ?? false;
        const rootActive = activeCategory === root.slug && !activeSubcategory;

        if (!hasChildren) {
          return (
            <li key={root.id} className="list-none">
              <CategoryLeaf
                label={root.name}
                count={root.productCount}
                active={rootActive}
                onClick={() => onSelect(root.slug, "")}
              />
            </li>
          );
        }

        return (
          <li key={root.id} role="treeitem" aria-expanded={open} className="list-none">
            <div
              className={cn(
                "flex items-stretch overflow-hidden rounded-xl border transition-colors",
                open || rootActive ? "border-gold/25 bg-[var(--surface-2)]/60" : "border-[var(--line)]",
              )}
            >
              <button
                type="button"
                onClick={() => onSelect(root.slug, "")}
                className="flex min-h-11 min-w-0 flex-1 items-center gap-2 px-3 py-2.5 text-right text-sm font-medium"
              >
                <span className="flex-1">{root.name}</span>
                <span className="shrink-0 rounded-md bg-[var(--surface)] px-1.5 py-0.5 text-[11px] text-[var(--muted)]">
                  {root.productCount}
                </span>
              </button>
              <button
                type="button"
                aria-expanded={open}
                onClick={() => toggle(root.id)}
                className={cn(
                  "flex w-11 shrink-0 items-center justify-center border-s border-[var(--line)]",
                  open ? "bg-gold/10 text-gold-deep" : "text-[var(--muted)]",
                )}
              >
                <ChevronDown className={cn("category-tree-chevron size-4", open && "category-tree-chevron--open")} />
              </button>
            </div>
            <div className={cn("category-tree-collapse grid", open ? "category-tree-collapse--open" : "category-tree-collapse--closed")}>
              <div className="min-h-0 overflow-hidden">
                <ul className="category-tree-collapse__inner mr-2 mt-1 space-y-0.5 border-s-2 border-gold/15 pr-2">
                  {root.children.map((child) => (
                    <li key={child.id} className="list-none">
                      <CategoryLeaf
                        label={child.name}
                        count={child.productCount}
                        active={activeSubcategory === child.id}
                        indent
                        onClick={() =>
                          onSelect(root.slug, activeSubcategory === child.id ? "" : child.id)
                        }
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
      {hiddenCount > 0 ? (
        <li className="list-none pt-1">
          <button
            type="button"
            onClick={() => setShowAll((value) => !value)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-dashed border-[var(--line)] px-3 py-2.5 text-xs font-medium text-gold-deep transition hover:border-gold/45 hover:bg-gold/8 dark:text-gold-soft"
          >
            {showAll ? (
              <>نمایش کمتر</>
            ) : (
              <>مشاهده بیشتر ({formatNumber(hiddenCount)} دسته)</>
            )}
            <ChevronDown className={cn("size-3.5 transition", showAll && "rotate-180")} />
          </button>
        </li>
      ) : null}
    </ul>
  );
}

function CategoryLeaf({
  label,
  count,
  active,
  onClick,
  indent,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  indent?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center justify-between rounded-lg py-2.5 text-right text-sm transition",
        indent ? "px-2" : "px-3",
        active
          ? "bg-gold/12 font-medium text-gold-deep shadow-[inset_2px_0_0_0_var(--color-gold)] dark:text-gold-soft"
          : "hover:bg-[var(--surface-2)]",
      )}
    >
      <span>{label}</span>
      <span className="text-xs text-[var(--muted)]">{count}</span>
    </button>
  );
}