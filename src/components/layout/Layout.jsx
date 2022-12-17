import React from 'react'
// import './Layout.scss'

// const backgrounds = {
//     home: {
//         mobile: 'http:/assets/home/background-home-mobile.jpg',
//         tablet: 'http:/assets/home/background-home-tablet.jpg',
//         desktop: 'http:/assets/home/background-home-desktop.jpg',
//     },

//     destination: {
//         mobile: 'http:/assets/destination/background-destination-mobile.jpg',
//         tablet: 'http:/assets/destination/background-destination-tablet.jpg',
//         desktop: 'http:/assets/destination/background-destination-desktop.jpg',
//     },
// }

const Layout = ({ children }) => {
    return <div className='layout'>{children}</div>
}

export default Layout
