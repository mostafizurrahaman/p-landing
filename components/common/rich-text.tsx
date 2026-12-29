import { cleanHtml } from "@/lib/html";
import { cn } from "@/lib/utils";

export function RichText({ html, className }: { html: string; className?: string }) {
  return <div className={cn("rich-text", className)} dangerouslySetInnerHTML={{ __html: cleanHtml(html) }} />;
}
