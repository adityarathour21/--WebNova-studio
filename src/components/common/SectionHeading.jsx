import { motion } from 'framer-motion';

export default function SectionHeading({
  badge,
  title,
  highlight,
  description,
  align = 'center',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'}
    >
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full border border-electric-400/25 bg-electric-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-electric-400">
          <span className="h-1.5 w-1.5 rounded-full bg-electric-400 animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
