/* eslint-disable @next/next/no-img-element */
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

type Award = {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: readonly { title: string; icon: React.ReactNode; href: string }[];
};

export default function AwardsSection() {
  const awards = DATA.awards as readonly Award[];
  if (awards.length === 0) return null;
  return (
    <section id="awards" className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Awards</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
        </div>
        <Timeline>
          {awards.map((award) => (
            <TimelineItem key={award.title + award.dates} className="w-full flex items-start justify-between gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                {award.image ? (
                  <img
                    src={award.image}
                    alt={award.title}
                    className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border object-contain flex-none"
                  />
                ) : (
                  <div className="size-10 bg-card z-10 shrink-0 overflow-hidden p-1 border rounded-full shadow ring-2 ring-border flex-none" />
                )}
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                {award.dates && (
                  <time className="text-xs text-muted-foreground">{award.dates}</time>
                )}
                {award.title && (
                  <h3 className="font-semibold leading-none">
                    {award.links.length > 0 ? (
                      <Link
                        href={award.links[0].href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-foreground transition-colors"
                      >
                        {award.title}
                        <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                      </Link>
                    ) : (
                      award.title
                    )}
                  </h3>
                )}
                {award.location && (
                  <p className="text-sm text-muted-foreground">{award.location}</p>
                )}
                {award.description && (
                  <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">
                    {award.description}
                  </p>
                )}
                {award.links && award.links.length > 0 && (
                  <div className="mt-1 flex flex-row flex-wrap items-start gap-2">
                    {award.links.map((link, idx) => (
                      <Link
                        href={link.href}
                        key={idx}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Badge className="flex items-center gap-1.5 text-xs px-3 py-1 bg-primary text-primary-foreground cursor-pointer hover:opacity-80 transition-opacity">
                          {link.icon}
                          {link.title}
                          <ArrowUpRight className="size-3" aria-hidden />
                        </Badge>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
