interface LiveProjectButtonProps {
  href?: string;
  className?: string;
}

/**
 * LiveProjectButton — ghost/outline pill CTA.
 *
 * Appears on each project card. Links to a live deployment or repo
 * when available; falls back to a mailto inquiry otherwise.
 */
export default function LiveProjectButton({
  href = 'mailto:suvarshanroy1@gmail.com',
  className = '',
}: LiveProjectButtonProps) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base text-[#D7E2EA] font-medium uppercase tracking-widest transition-colors duration-200 hover:bg-[#D7E2EA]/10 ${className}`}
    >
      Live Project
    </a>
  );
}
