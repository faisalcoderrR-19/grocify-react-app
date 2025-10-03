import React from 'react'
import Banner from '../Banner/Banner'
import CategoryPage from '../CategoryPage/categoryPage'
import BgSeaFood from "../../assets/seafood-banner.jpg"

const Seafood = () => {
  return (
    <CategoryPage title="Dairy & Eggs" bgImage={BgSeaFood} categories={['Meat', 'SeaFood']} />
  )
}

export default Seafood