import React from 'react'
import Hero from '../Hero/Hero'

import Background from '../Background/Background'
import ApplicationsSection from '../ApplicationSection/ApplicationsSection'

import ServiceSection from '../ServiceSection/ServiceSection'
import MainHero from '../Hero/MainHero'


const Home = () => {
  return (
   <section>
    <MainHero/>
   
   <ServiceSection/>
    <ApplicationsSection/>

   
    <Background/>


</section>
  )
}

export default Home