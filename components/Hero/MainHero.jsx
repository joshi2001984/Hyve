import React from 'react'
import Hero from './Hero'
import HeroSecond from './HeroSecond'

const MainHero = () => {
  return (
   <section className="max-w-[1920px] py-50 w-full sm:px-7 px-2 mx-auto container bg-black"
   id='hero'>

<Hero/>
<HeroSecond/>

   </section>
  )
}

export default MainHero