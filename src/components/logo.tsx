import { BookOpenCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="rounded-lg bg-primary p-2 text-primary-foreground">
        <BookOpenCheck className="h-6 w-6" />
      </div>
      <span className="font-headline text-2xl font-bold tracking-tight group-data-[state=collapsed]/sidebar-wrapper:hidden">
        MCQTree
      </span>
    </div>
  );
}
