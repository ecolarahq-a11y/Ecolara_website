import Hero from '@/components/home/Hero'
import IconRow from '@/components/home/IconRow'
import Collage from '@/components/home/Collage'
import Impact from '@/components/home/Impact'
import Stories from '@/components/home/Stories'
import ProgramsBlock from '@/components/home/ProgramsBlock'
import InsightsBlock from '@/components/home/InsightsBlock'
import LabsBlock from '@/components/home/LabsBlock'
import CtaBand from '@/components/home/CtaBand'
import { getSettings } from '@/lib/settings'
import { getStories, getInsights } from '@/lib/home'

// Re-check the panel (Sanity) at most once a minute.
export const revalidate = 60

export default async function Home() {
  // Everything below comes from the Ecolara Panel when it is connected, and from safe defaults when it is not.
  const [settings, stories, insights] = await Promise.all([getSettings(), getStories(), getInsights()])
  return (
    <>
      <Hero settings={settings} />
      <IconRow />
      <Collage settings={settings} />
      <Impact settings={settings} />
      <Stories stories={stories} />
      <ProgramsBlock />
      <InsightsBlock items={insights} />
      <LabsBlock />
      <CtaBand />
    </>
  )
}
