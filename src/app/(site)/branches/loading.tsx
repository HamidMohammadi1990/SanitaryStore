import { HeroPageSkeleton } from "@/components/ui/page-skeleton";
import { Container } from "@/components/ui/container";

export default function BranchesLoading() {
  return (
    <>
      <HeroPageSkeleton tall />
      <Container className="py-10">
        <div className="h-72 animate-pulse rounded-[1.75rem] bg-[var(--surface-2)]" />
      </Container>
    </>
  );
}
