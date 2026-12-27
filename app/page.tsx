import { Navbar, Motion } from '@/components/navigation'
import { Hero } from '@/components/hero'
import { About, Skills, Work, Background } from '@/components/sections'
import { Contact, Footer } from '@/components/contact'

export default function Page() {
  return <><a className="skip" href="#main">Skip to content</a><Navbar/><main id="main"><Hero/><About/><Skills/><Work/><Background/><Contact/></main><Footer/><Motion/></>
}
