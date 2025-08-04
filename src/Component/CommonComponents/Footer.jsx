import React from 'react'

const Footer = () => {


      return (
        
        <>
        <div className="footer text-white p-5">
            <div className='row'>
                <div className='col-lg-6 col-md-12'>  
                        <div className='row'>
                            <div className='col-lg-4  col-md-4 col-12 text-center mb-5'>
                                <h1>Mixtas</h1>
                                <p>Whether you're a trendesetter<br></br>a minimalist, or an adventurer<br></br>at heart mixtas as<br></br>something for everyone.our<br></br>diverse range of style caters <br></br> to various persons</p>
                                <div className="d-flex gap-1" id='icon'>
                                        <i className="bi bi-facebook bg"></i>
                                        <i className="bi bi-twitter-x"></i>
                                        <i className="bi bi-instagram"></i>
                                        <i className="bi bi-youtube"></i>
                                </div>
                            </div>
                            <div className='col-lg-4  col-md-4 col-12 text-center mb-5' id="ptag" >
                              <h4>About Us</h4>
                              <p>our story</p>
                              <p>mission & values</p>
                              <p>meet the team</p>
                              <p>sustainability<br></br>efforts</p>
                              <p>brand partnerships</p>
                              <p>influncers</p>
                              <p>collabration</p>
                          </div>
                          <div className='col-lg-4 col-md-4 col-12 text-center mb-5' id="ptag">
                              <h4>Accessibility</h4>
                              <p>Accessibility</p>
                              <p>statement</p>
                              <p>site map</p>
                              <p>web Accessibility <br></br>options</p>
                              <p>ADA compliance</p>
                              <p>privacy policy</p>
                              <p>terms of service</p>
                          </div>
                        </div>
                    </div>
                    <div className='col-lg-6 col-md-12'>
                      <div className='row'>
                      <div className=" col-lg-6 col-md-6 text-center mb-5" id="ptag">
                          <h4>Join our<br></br>Community</h4>
                          <p>vip membership</p>
                          <p>loyalty program</p>
                          <p>customer reviews</p>
                          <p>style forums</p>
                          <p>job opening</p>
                          <p>culture and values</p>
                      </div>
                      <div className=" col-lg-6 col-md-6 text-center mb-5">
                          <h1>Lets's get in <br></br> touch</h1>
                          <p>sign up for our newsletter and <br></br>receive 10% off your</p>
                          <input type="text"  placeholder='Enter your email  --->' className='form-control'/>
                      </div>
                      </div>
                  </div>
              </div>
            
              
          <br></br>
        
        <hr></hr>
        <div className="row">
            <div className='col-lg-6 col-12 mb-3 text-center'>
              <h6>&copy; 2025 All rights reserved.Designed by <a href='mailto:ganapathitechie01@gmail.com' id='mail'>ganapathitechie01@gmail.com</a></h6>
            </div>
            <div className='col-lg-6 col-12 text-center'>
              <img src="src/assets/images/FooterImages/payment_icon1.svg"  />
            </div>
          
        </div>
      </div>
        </>
      )
}

export default Footer