import React from 'react'
import { WebHeader } from '../../../../components/web/Header/WebHeader'
import {Footer} from '../../../../components/web/Footer/Footer'
import { ContactForm } from './ContactForm/ContactForm'
import { ContactExtras } from './ContactFeedback&Emergency/ContactExtras'
import { OfficeLocation } from './OfficeLocationSection/OfficeLocation'
import { ContactUsHero } from './ContactUsHeroSection/ContactUsHero'

export const ContactUs = () => {
  return (
    <div>
        <WebHeader/>
        <ContactUsHero/>
        <ContactForm/>
        <ContactExtras/>
        <OfficeLocation/>
        <Footer/>
    </div>
  )
}
