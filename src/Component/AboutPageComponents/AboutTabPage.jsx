import React, { useState } from 'react'
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';    
import FirstTab from './FirstTab';
import SecondTab from './SecondTab'
import ThirdTabPage from './ThirdTabPage';
import FourthTabPage from './FourthTabPage';

const AboutTapPage = () => {
   
      const [activetab, setactivetab] = useState('home');
      const handleclick = (tabname) => {
        setactivetab(tabname)
      }
     const getColor = (tabname) => {
        return activetab===tabname?'black':'gray'
     }
  return (
    
    <>

   <div className="container mt-5">
     <Tabs
      id="fill-tab-example"
      activeKey={activetab}
      onSelect={(k) => setactivetab(k)}
      className="mb-5"
      justify
    >
      <Tab eventKey="home" title={<h3 style={{color: getColor('home')}} onClick={()=>handleclick('home')}>About Mixtas</h3>}>
       <FirstTab/>
      </Tab>

      <Tab eventKey="profile" title={<h3 style={{color: getColor('profile')}} onClick={()=>handleclick('profile')}>Our Story</h3>}>
       <SecondTab/>
      </Tab>

      <Tab eventKey="contact" title={<h3 style={{color: getColor('contact')}} onClick={()=>handleclick('contact')}>Our Mission</h3>}>
       <ThirdTabPage/>
      </Tab>

       <Tab eventKey="connect" title={<h3 style={{color: getColor('connect')}} onClick={()=>handleclick('connect')}>Connect with Us</h3>}>
       <FourthTabPage/>
      </Tab>
    </Tabs>
   </div>
    <br /><br />
    <br /><br />
    </>
  )
}

export default AboutTapPage 
