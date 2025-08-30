import React from 'react'
import { Footer } from '../../../../components/web/Footer/Footer'
import { DriverHeroSection} from '../DriveHeroPage/DriverHeroSection';
import { DriverEarningPage  } from '../DriverEarningPage/DriverEarningPage';
import { WebHeader } from '../../../../components/web/Header/WebHeader'
import { DriverDocumentSection } from '../DriverDocumentSection/DriverDocumentSection';
import { DriverHowToStartCard} from '../DriverHowToStartSection/DriverHowToStartCard';
import {DriverAppDownload} from '../DriverDownloadApp/DriverAppDownload'

export const DriverHomePage = () => {
  return (
    <div>
        <WebHeader/>
        <DriverHeroSection/>
        <DriverEarningPage/>
        <DriverDocumentSection/>
        <DriverAppDownload/>
        <DriverHowToStartCard/>
        <Footer/>
    </div>
  )
}
