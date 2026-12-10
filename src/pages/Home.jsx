import { Hero } from '../components/Hero'
import { Marquee } from '../components/Marquee'
import { DetoxStory, Featured, Ranges, Spotlight, Trio } from '../components/Features'
import { Finder } from '../components/Finder'
import { About } from '../components/About'
import { PosterWall } from '../components/PosterWall'

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Featured />
      <PosterWall />
      <Ranges />
      <Spotlight />
      <Trio />
      <DetoxStory />
      <Finder />
      <About />
    </>
  )
}
