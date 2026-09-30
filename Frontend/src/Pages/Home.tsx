import React from 'react'
import Hero from '../Components/HomeComponents/Hero'
import LatestCollection from '../Components/HomeComponents/LatestCollection'
import BestSeller from '../Components/HomeComponents/BestSeller'
import OurPolicy from '../Components/HomeComponents/OurPolicy'
import LatestHome from '../Components/HomeComponents/LatestHome'

export default function Home() {
  return (
    <>
      <Hero />
      <LatestCollection/>
      <BestSeller/>
      <OurPolicy/>
      <LatestHome/>
    </>
  )
}
