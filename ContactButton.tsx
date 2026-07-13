interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
}

/**
 * ContactButton — signature gradient pill CTA.
 *
 * Used across Hero, About, and anywhere a primary call-to-action
 * to reach Suvarshan is needed. Wraps a mailto: link by default.
 */
export default function ContactButton({ onClick, className = '' }: ContactButtonProps) {
  return (
    <a
      href="mailto:suvarshanroy1@gmail.com"
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full bg-[#4f46e5] px-7 py-3 text-sm font-medium uppercase tracking-[0.25em] text-white shadow-[0_12px_30px_rgba(79,70,229,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4338ca] ${className}`}
    >
      Contact Me
    </a>
  );
}
