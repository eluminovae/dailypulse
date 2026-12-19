import type { Metrics } from "../../types";

interface MetricsCardProps {
  item: Metrics;
  iconSize: string;
  flexStyles: string;
}

export const MetricsCard = ({item, iconSize, flexStyles}: MetricsCardProps) => {
  const Icon = item.icon;
  return (
    <div key={item.title} className={`flex ${flexStyles} gap-4 p-4 min-w-fit rounded-2xl border border-slate-300 bg-white`}>
      <div className={`flex p-3 rounded-[14px] bg-slate-100`}>
        <Icon className={`${iconSize} stroke-dp-neon-green`}/>
      </div>
      <div>
        <span className="text-sm font-medium text-slate-400 dark:text-slate-400">{item.title}</span>
        <p className="text-md font-bold text-slate-700 dark:text-white">{item.value} {item.text}</p>
      </div>
    </div>
  )
}