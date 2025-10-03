import React from 'react'
import CategoryPage from '../CategoryPage/categoryPage'
import BgFruits from "../../assets/fruits-banner.jpg"

const Fruits = () => {
  return (
    <CategoryPage title="Fruits & Veggies" bgImage={BgFruits} categories={['Fruits', 'Vegetables']} />
  )
}

export default Fruits