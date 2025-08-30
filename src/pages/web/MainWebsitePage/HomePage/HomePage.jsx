import React from 'react'
import { WebHeader } from '../../../../components/web/Header/WebHeader'
import { HeroSection } from './HeroSection/HeroSection'
import { Footer } from '../../../../components/web/Footer/Footer'
import { FeatureSection } from './FeatureSection/FeatureSection'
import { OverviewPage } from './OverviewPage/OverviewPage'
import { HowToStart } from './HowToStartSection/HowToStart'
import { RideShareAppDownload } from './RideShareAppDownloadPage/RideShareAppDownload'
import { BlogList } from '../../Blog/BlogList/BlogList'

export const HomePage = () => {
  return (
    <div>
        <WebHeader/>
        <HeroSection/>
        <FeatureSection/>
        <OverviewPage/>
        <HowToStart/>
        <RideShareAppDownload/>
        <BlogList/>
        <Footer/>
    </div>
  )
}
