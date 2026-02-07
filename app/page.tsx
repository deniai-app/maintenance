import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Construction,
  ArrowRight,
  Bell,
  TriangleAlert,
  RefreshCw,
} from "lucide-react";

export default function HomePage() {
  const t = useTranslations("underMaintenance");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-16">
      {/* Background decorative elements */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="bg-primary/3 absolute -top-24 -right-24 h-96 w-96 rounded-full blur-3xl" />
        <div className="bg-primary/2 absolute -bottom-32 -left-32 h-120 w-120 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        {/* Icon */}
        <div className="bg-muted mb-8 flex size-16 items-center justify-center rounded-2xl">
          <Construction className="text-muted-foreground size-8" />
        </div>

        {/* Title */}
        <h1 className="text-foreground text-3xl font-semibold tracking-tight sm:text-4xl">
          {t("title")}
        </h1>

        {/* Description */}
        <p className="text-muted-foreground mt-3 max-w-md text-base leading-relaxed">
          {t("message")}
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <Link href="https://status.deniai.app/">
              <Bell className="size-4" />
              {t("status")}
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link href="https://deniai.app/">
              {t("home")}
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>

        {/* Divider */}
        <div className="bg-border my-10 h-px w-full" />

        {/* Help card */}
        <div className="bg-card border-border w-full rounded-xl border p-5 text-left shadow-sm">
          <div className="flex items-start gap-3">
            <div className="bg-muted mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg">
              <TriangleAlert className="text-muted-foreground size-4" />
            </div>
            <div>
              <h2 className="text-card-foreground text-sm font-medium">
                {t("alert.title")}
              </h2>
              <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                {t("alert.message")}
              </p>
              <div className="mt-3 flex items-center gap-1.5">
                <RefreshCw className="text-muted-foreground size-3.5" />
                <span className="text-muted-foreground font-mono text-xs">
                  Ctrl + Shift + R
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
