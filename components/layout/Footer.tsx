import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-8">
      <div className="flex w-full flex-col gap-1 pl-5 pr-5 sm:flex-row sm:items-center sm:justify-between sm:pl-8 sm:pr-8 lg:pl-10 lg:pr-12 xl:pl-12 xl:pr-16">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="font-mono text-[11px] text-muted">
          Senior Android Developer
        </p>
      </div>
    </footer>
  );
}
