import React from 'react'
import Navbar from './Navbar'
import OnBoard from '../components/OnBoard'
import MoreEren from '../components/MoreEren'
import MoreProjects from '../components/MoreProjects'

const Home = () => {
    return (
        <div className='w-full'>
            <Navbar />
            <OnBoard />
            <MoreEren />
            <MoreProjects />
        </div>
    )
}

export default Home
