import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "navy" | "gold" | "secondary" | "whatsapp" | "ghost" | "ghost-light";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary: "bg-[#15803D] text-white shadow-sm hover:bg-[#166534] hover:shadow-glow",
  navy: "bg-[#0B2545] text-white shadow-sm hover:bg-[#133560] hover:shadow-navy",
  gold: "bg-[#EAB308] text-[#0B2545] font-bold shadow-sm hover:bg-[#FACC15]",
  secondary: "bg-white text-[#0B2545] border border-slate-300 shadow-xs hover:bg-slate-50 hover:border-slate-400",
  whatsapp: "bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D] hover:shadow-glow",
  ghost: "text-[#0B2545] border border-slate-200 bg-slate-50/70 hover:bg-slate-100 hover:border-slate-300",
  "ghost-light": "text-white border border-white/25 bg-white/10 hover:bg-white/20",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Brasileirão",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
