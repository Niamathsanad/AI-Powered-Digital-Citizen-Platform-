import type { Lang } from '@/types'

interface Activity {
    icon: string
    text: string
    textPs?: string
    textFa?: string
    time: string
    dotColor: string
}

interface ActivityFeedProps {
    activities: Activity[]
    lang?: Lang
    title?: string
}

export function ActivityFeed({ activities, lang = 'en', title = 'Recent Activity' }: ActivityFeedProps) {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="font-bold text-gray-900 text-sm">{title}</h3>
            </div>
            <div className="divide-y divide-gray-50">
                {activities.map((item, i) => (
                    <div key={i} className="flex items-start gap-3 px-5 py-3.5 hover:bg-gray-50/50 transition-colors">
                        <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${item.dotColor}`} />
                        <div className="flex-1 min-w-0">
                            <p className={`text-sm text-gray-700 font-medium leading-snug ${lang !== 'en' ? 'font-pashto text-right' : ''}`}>
                                {lang === 'ps' && item.textPs ? item.textPs : lang === 'fa' && item.textFa ? item.textFa : item.text}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                        </div>
                        <span className="text-lg flex-shrink-0">{item.icon}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
