import React from 'react'

import MarathonEvent from '../component/MarathonEvent'
import Banner from '../component/Banner'
import Sort from '../component/Sort'


const Home = () => {

  return (
    <div>
  <Banner></Banner>
  <Sort></Sort>
      <MarathonEvent></MarathonEvent>
     
    </div>
  )
}
export default Home