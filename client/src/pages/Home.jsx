import React from 'react'
import Hero from '../components/Hero'
import FeaturedDestination from '../components/featuredDestination'
import ExclusiveOffer from '../components/ExclusiveOffer'
import Testimonials from '../components/Testimonials'
import NewsLatter from '../components/NewsLatter'



const Home = () => {
  return (
    <div>
      <Hero/>
      <FeaturedDestination/>
      <ExclusiveOffer/>
      <Testimonials/>
      <NewsLatter/>
      
    </div>
  )
}

export default Home
