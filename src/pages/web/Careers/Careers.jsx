import React from 'react'
import {WebHeader} from '../../../components/web/Header/WebHeader'
import {Footer} from '../../../components/web/Footer/Footer'
import { CareersList } from './CareersList'

export const Careers = () => {
  return (
    <div>
        <WebHeader/>
        <CareersList/>
        <Footer/>
    </div>
  )
}
