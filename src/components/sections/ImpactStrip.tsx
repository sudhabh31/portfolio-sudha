const stats = [
  { value: '10+', label: 'years in data and analytics' },
  { value: '$1.4M', label: 'yearly impact from BI modernization' },
  { value: '~$5M', label: 'yearly spend prevented through fraud detection' },
  { value: '15+', label: 'customer-facing analytics products' },
  { value: '100+', label: 'daily dashboard users' },
]

export default function ImpactStrip() {
  return (
    <section aria-label="Impact at a glance" className="border-y border-border bg-surface px-6 py-8">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <li key={stat.label} className="text-center last:col-span-2 md:last:col-span-1">
            <span className="block text-3xl font-extrabold tracking-tight text-text-primary lg:text-4xl">
              {stat.value}
            </span>
            <span className="mt-1 block text-sm leading-snug text-text-secondary">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
