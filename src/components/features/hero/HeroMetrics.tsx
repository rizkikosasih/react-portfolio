interface MetricItem {
  value: string
  label: string
}

const metrics: MetricItem[] = [
  { value: '4+', label: 'Tahun Pengalaman Kerja' },
  { value: '4', label: 'Institusi & Perusahaan' },
  { value: 'Backend', label: 'Fokus Utama API & Data' },
]

export const HeroMetrics = () => {
  return (
    <div className="border-border/70 mt-10 grid grid-cols-3 gap-4 border-t pt-6 text-left">
      {metrics.map((item) => (
        <div key={item.label}>
          <div className="text-foreground text-xl font-extrabold tracking-tight sm:text-2xl">
            {item.value}
          </div>
          <div className="text-muted-foreground mt-1 text-xs leading-tight font-semibold">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}
