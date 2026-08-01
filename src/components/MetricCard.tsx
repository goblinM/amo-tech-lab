import { BriefcaseBusiness, Clock3, Zap } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { Localized } from '../data/portfolio';

const icons = { briefcase: BriefcaseBusiness, zap: Zap, clock: Clock3 };
export function MetricCard({ value, label, icon }: { value: Localized; label: Localized; icon: string }) {
  const { language } = useLanguage();
  const Icon = icons[icon as keyof typeof icons];
  return <article className={`metric metric-${icon}`}><span className="metric-icon"><Icon/></span><span><b>{value[language]}</b><small>{label[language]}</small></span></article>;
}
