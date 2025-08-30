import React from 'react'
import { WebHeader } from '../../../../components/web/Header/WebHeader'
import { Footer } from '../../../../components/web/Footer/Footer'
import { AboutUsHero } from './AboutUsHero/AboutUsHero'
import { FeatureSection } from '../HomePage/FeatureSection/FeatureSection'
import { IntroPage } from './IntroOfWebsite/IntroPage'
import { MissionAndVission } from './MissionAndVission/MissionAndVission'

export const AboutUs = () => {
  return (
    <div>
      <WebHeader/>
      <AboutUsHero/>
      <FeatureSection/>
      <IntroPage/>
      <MissionAndVission/>
      <Footer/>
    </div>
  )
}
