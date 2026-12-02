import { Container } from "@/components/layout/Container";
import { PixelCat } from "@/components/ui/PixelCat";
import { SectionKicker } from "@/components/ui/SectionKicker";
import { StackIcon } from "@/components/stack/StackIcon";
import { stackCategories } from "@/lib/stack";
import type { StackCategory } from "@/lib/stack";

const frontend = stackCategories.find((c) => c.id === "frontend")!;
const backend = stackCategories.find((c) => c.id === "backend")!;
const database = stackCategories.find((c) => c.id === "database")!;
const devops = stackCategories.find((c) => c.id === "devops")!;

function StackNode({ category }: { category: StackCategory }) {
  return (
    <div className="relative flex w-full flex-col gap-4 border border-outline-variant bg-background p-5 md:w-60">
      <div>
        <h3 className="font-code-label text-secondary">{category.label}</h3>
        <p className="mt-1.5 font-body-md text-xs text-muted-foreground">
          {category.description}
        </p>
      </div>
      <ul className="mt-auto flex flex-wrap gap-2">
        {category.items.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-1.5 border border-outline-variant/60 px-2 py-1 font-code-label text-[11px] text-foreground"
          >
            <StackIcon id={item.icon} className="size-3.5" />
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DataConnector() {
  return (
    <div className="relative flex h-10 w-full shrink-0 items-center justify-center self-center md:w-12 lg:w-16">
      <div className="absolute inset-0 m-auto h-full w-px bg-outline-variant md:h-px md:w-full" />
    </div>
  );
}

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="scroll-mt-32 border-t border-outline-variant py-(--spacing-stack-lg)"
    >
      <Container>
        <SectionKicker index="03" label="TECH STACK" />
        <h2 className="max-w-2xl font-headline-lg text-foreground">
          Tools I reach for, and why they earn a place in the stack.
        </h2>

        <div className="relative mt-(--spacing-stack-md)">
          <PixelCat size={6} delay={2.4} className="-top-13 right-10" text="These are all the tools i use!" />

          <div className="border border-outline-variant bg-background p-6 md:p-8">
            <div className="relative flex flex-col items-center gap-0 md:flex-row md:items-stretch md:justify-center">
              <StackNode category={frontend} />
              <DataConnector />
              <StackNode category={backend} />
              <DataConnector />
              <StackNode category={database} />
            </div>

            {/* Tools & DevOps: the layer underneath everything above */}
            <div className="mt-10 border-t border-dashed border-outline-variant pt-6">
              <div className="flex items-center gap-3">
                <span className="font-code-label text-[11px] text-secondary">
                  {devops.label.toUpperCase()}
                </span>
                <span className="h-px flex-1 bg-outline-variant" aria-hidden />
                <span className="font-code-label text-[10px] text-muted-foreground">
                  used across every layer above
                </span>
              </div>
              <p className="mt-2 max-w-xl font-body-md text-xs text-muted-foreground">
                {devops.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {devops.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center gap-1.5 border border-outline-variant/60 px-2 py-1 font-code-label text-[11px] text-foreground"
                  >
                    <StackIcon id={item.icon} className="size-3.5" />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
