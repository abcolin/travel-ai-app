import { Bot, Map, MapPin, Plane } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import { Button } from '@/components/button'
import { Card, CardDescription, CardTitle } from '@/components/card'

type Feature = {
  title: string
  description: string
  icon: LucideIcon
}

const features: Feature[] = [
  {
    title: '我的行程',
    description: '创建与管理即将出发的旅程。',
    icon: Plane,
  },
  {
    title: '路线规划',
    description: '按天安排景点、交通与住宿。',
    icon: Map,
  },
  {
    title: '收藏地点',
    description: '保存想去的城市、餐厅和景点。',
    icon: MapPin,
  },
  {
    title: '旅行助手',
    description: '后续将通过 MCP server 接入 AI 能力。',
    icon: Bot,
  },
]

export function FeatureGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature) => (
        <li key={feature.title}>
          <Card className="h-full">
            <feature.icon className="size-5 text-primary" aria-hidden="true" />
            <CardTitle>{feature.title}</CardTitle>
            <CardDescription>{feature.description}</CardDescription>
            <Button variant="outline" disabled className="mt-auto self-start">
              即将推出
            </Button>
          </Card>
        </li>
      ))}
    </ul>
  )
}
