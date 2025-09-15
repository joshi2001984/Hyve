import React from 'react'
import Image from 'next/image'
import HowItWorks from '../HowItWorks/HowItWorks'
import Contact from '../Contact/Contact'
import VirtualBenefit from '../VirtualBenefit/VirtualBenefit'

const Background = () => {
  return (
    <section className='relative'>
<img src="/images/background.webp" alt="background-image" className="absolute right-0 h-full object-cover"/>


<VirtualBenefit/>
<HowItWorks/>
<Contact/>

    </section>
  )
}

export default Background