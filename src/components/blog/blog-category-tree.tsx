"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { BlogFacets } from "@/services/blog.service";
import { BLOG_CATEGORY_TREE, type BlogCategoryTreeNode } from "@/lib/blog-taxonomy";
import { cn } from "@/lib/cn";

function countForSlug(slug: string | undefined, facets: BlogFacets, total: number): number | undefined {
  if (!slug) return total;
  return facets.categories.find((c) => c.slug === slug)?.count;
}

function labelForSlug(node: BlogCategoryTreeNode, facets: BlogFacets): string {
  if (!node.slug) return node.label;
  return facets.categories.find((c) => c.slug === node.slug)?.label ?? node.label;
}

function groupContainsSlug(node: BlogCategoryTreeNode, slug: string): boolean {
  if (node.slug === slug) return true;
  return node.children?.some((child) => groupContainsSlug(child, slug)) ?? false;
}

function groupTotal(node: BlogCategoryTreeNode, facets: BlogFacets): number {
  return node.children?.reduce((sum, child) => sum + (countForSlug(child.slug, facets, 0) ?? 0), 0) ?? 0;
}

function TreeCollapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={cn(
        "category-tree-collapse grid",
        open ? "category-tree-collapse--open" : "category-tree-collapse--closed",
      )}
    >
      <div className="overflow-hidden">
        <div className="category-tree-collapse__inner">{children}</div>
      </div>
    </div>
  );
}

export function BlogCategoryTree({
  facets,
  activeSlug,
  totalCount,
  onSelect,
}: {
  facets: BlogFacets;
  activeSlug: string;
  totalCount: number;
  onSelect: (slug: string) => void;
}) {
  const total = useMemo(
    () => totalCount || facets.categories.reduce((sum, c) => sum + c.count, 0),
    [facets.categories, totalCount],
  );

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeSlug) return;
    setOpenGroups((prev) => {
      const next = { ...prev };
      for (const node of BLOG_CATEGORY_TREE) {
        if (node.children?.length && groupContainsSlug(node, activeSlug)) {
          next[node.id] = true;
        }
      }
      return next;
    });
  }, [activeSlug]);

  function toggleGroup(id: string) {
    setOpenGroups((prev) => ({ ...prev, [id]: !(prev[id] ?? false) }));
  }

  return (
    <ul className="space-y-1" role="tree">
      {BLOG_CATEGORY_TREE.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          depth={0}
          facets={facets}
          activeSlug={activeSlug}
          total={total}
          openGroups={openGroups}
          onToggleGroup={toggleGroup}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

function TreeNode({
  node,
  depth,
  facets,
  activeSlug,
  total,
  openGroups,
  onToggleGroup,
  onSelect,
}: {
  node: BlogCategoryTreeNode;
  depth: number;
  facets: BlogFacets;
  activeSlug: string;
  total: number;
  openGroups: Record<string, boolean>;
  onToggleGroup: (id: string) => void;
  onSelect: (slug: string) => void;
}) {
  const hasChildren = Boolean(node.children?.length);
  const isGroup = hasChildren && node.slug === undefined;
  const open = isGroup ? (openGroups[node.id] ?? false) : false;
  const slug = node.slug ?? "";
  const isAll = node.id === "all";
  const activeAll = isAll && !activeSlug;

  const count = countForSlug(isAll ? "" : node.slug, facets, total);
  const label = labelForSlug(node, facets);

  if (isGroup) {
    const groupCount = groupTotal(node, facets);
    return (
      <li role="treeitem" aria-expanded={open} className="list-none">
        <div
          className={cn(
            "flex items-stretch overflow-hidden rounded-xl border transition-colors duration-200",
            open ? "border-gold/25 bg-[var(--surface-2)]/60" : "border-[var(--line)] bg-[var(--surface)]",
          )}
        >
          <button
            type="button"
            onClick={() => onToggleGroup(node.id)}
            className="flex min-h-11 min-w-0 flex-1 items-center gap-2 px-3 py-2.5 text-right transition hover:bg-black/[0.02] dark:hover:bg-white/[0.03]"
          >
            <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
            <span className="shrink-0 rounded-md bg-[var(--surface)] px-1.5 py-0.5 text-[11px] tabular-nums text-[var(--muted)]">
              {groupCount}
            </span>
          </button>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? `بستن ${label}` : `نمایش زیردسته‌های ${label}`}
            onClick={() => onToggleGroup(node.id)}
            className={cn(
              "flex w-11 shrink-0 items-center justify-center border-s border-[var(--line)] transition-colors",
              open ? "bg-gold/10 text-gold-deep dark:text-gold-soft" : "text-[var(--muted)] hover:bg-[var(--surface-2)]",
            )}
          >
            <ChevronDown
              className={cn("category-tree-chevron size-4", open && "category-tree-chevron--open")}
              aria-hidden
            />
          </button>
        </div>
        <TreeCollapse open={open}>
          <ul
            className="mr-2 mt-1 space-y-0.5 border-s-2 border-gold/15 pr-2 ps-1"
            role="group"
            style={{ marginRight: `${4 + depth * 4}px` }}
          >
            {node.children!.map((child) => (
              <TreeNode
                key={child.id}
                node={child}
                depth={depth + 1}
                facets={facets}
                activeSlug={activeSlug}
                total={total}
                openGroups={openGroups}
                onToggleGroup={onToggleGroup}
                onSelect={onSelect}
              />
            ))}
          </ul>
        </TreeCollapse>
      </li>
    );
  }

  const selected = isAll ? activeAll : activeSlug === slug;

  return (
    <li role="treeitem" className="list-none">
      <button
        type="button"
        onClick={() => onSelect(isAll ? "" : slug)}
        className={cn(
          "flex w-full min-h-10 items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-right text-sm transition-colors duration-200",
          selected
            ? "bg-gold/12 font-medium text-gold-deep shadow-[inset_2px_0_0_0_var(--color-gold)] dark:text-gold-soft"
            : "text-foreground hover:bg-[var(--surface-2)]",
        )}
        style={depth > 0 ? { paddingRight: `${4 + depth * 6}px` } : undefined}
      >
        <span>{label}</span>
        {count !== undefined ? (
          <span className="shrink-0 text-[11px] tabular-nums text-[var(--muted)]">{count}</span>
        ) : null}
      </button>
    </li>
  );
}