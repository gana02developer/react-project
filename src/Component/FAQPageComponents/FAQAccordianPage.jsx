import React from 'react'

const FAQAccordianPage = () => {
  return (
  <>
  <br /><br />
  <br /><br />
  <div className='container'>
    <div className='row'>
      <div className='col-lg-6 mb-5'>
        <div className="accordion " id="accordionExampleOne">
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingOne">
                <button className="accordion-button text-dark fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                    What is your return policy?
                </button>
                </h2>
                <div id="collapseOne" className="accordion-collapse collapse show"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                    We offer a hassle-free return policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Please refer to our Returns & Exchanges page for detailed instructions.
                </div>
                </div>
            </div>
        
      <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingTwo">
                <button className="accordion-button text-dark  fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                    How do I track my order?
                </button>
                </h2>
                <div id="collapseTwo" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                    Tracking your order is easy! Once your order is shipped, we’ll send you a confirmation email with a tracking number. You can use this number to track your order’s status on our Order Tracking page.
                </div>
                
            </div> 
         </div>
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingThree">
                <button className="accordion-button text-dark  fw-bold  collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                    What payment methods do you accept?
                </button>
                </h2>
                <div id="collapseThree" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                    We accept major credit cards (Visa, MasterCard, American Express) and PayPal for secure and convenient payments.
                </div>
                
            </div> 
         </div>
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingFour">
                <button className="accordion-button text-dark  fw-bold  collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour">
                    Do you offer international shipping?
                </button>
                </h2>
                <div id="collapseFour" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                   Yes, we offer international shipping to most countries. Shipping fees and delivery times may vary based on your location. Please refer to our Shipping Information page for more details.
                </div>
                
            </div> 
         </div>
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingFive">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive">
                    How can I contact your customer support?
                </button>
                </h2>
                <div id="collapseFive" className="accordion-collapse  collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                    You can reach our friendly customer support team through our Contact Us page, where you’ll find a contact form and our email address. We’re here to assist you with any questions or concerns you may have.
                </div>
                
            </div> 
         </div>
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingSix">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix">
                    Are the sizes true to measurements?
                </button>
                </h2>
                <div id="collapseSix" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                   We provide detailed size charts for each product to help you find the perfect fit. Please refer to the size chart on the product page to ensure you choose the right size.
                </div>
                </div>
            </div> 
        
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingSeven">
                <button className="accordion-button text-dark  fw-bold  collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven">
                    Can I modify or cancel my order after it's been placed?
                </button>
                </h2>
                <div id="collapseSeven" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleOne">
                <div className="accordion-body text-secondary">
                    We process orders quickly to ensure fast delivery, so modifications or cancellations may be limited. Contact our customer support as soon as possible, and we’ll do our best to assist you.
                </div> 
            </div> 
            </div>
         </div>
       </div>
       <div className='col-lg-6 mb-5'>
        <div className="accordion" id="accordionExampleTwo">
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingEight">
                <button className="accordion-button text-dark fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight">
                   Do you offer gift wrapping services?
                </button>
                </h2>
                <div id="collapseEight" className="accordion-collapse collapse show"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    Yes, we offer gift wrapping services for a small additional fee. You can select this option during the checkout process.
                </div>
                </div>
            
        </div>
      <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingNine">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseNine">
                   How do I care for my garments?
                </button>
                </h2>
                <div id="collapseNine" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    Care instructions can usually be found on the product’s care label or on the product page itself. We recommend following the provided guidelines to ensure the longevity and quality of your items.
                </div>
                </div>
           
         </div>
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingTen">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTen">
                    Do you offer online ordering and shipping?
                </button>
                </h2>
                <div id="collapseTen" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    Yes, we offer online ordering with shipping options available. Contact us for more information.
                </div>
                </div>
            </div> 
         
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingLeven">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseLeven">
                    Can I sign up for exclusive offers and updates?
                </button>
                </h2>
                <div id="collapseLeven" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                   Absolutely! Join our newsletter to receive exclusive offers, promotions, and updates on the latest fashion trends. You can sign up at the bottom of our homepage.
                </div>
                </div>
            
         </div>
         <br />
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingTewel">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTewel">
                    How do I create an account?
                </button>
                </h2>
                <div id="collapseTewel" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    Creating an account is easy! Simply click on the “Sign Up” link at the top of the page and follow the prompts to enter your information. You’ll then have access to order history, wishlists, and faster checkout.
                </div>
                </div>
            </div> 
        
         <br />
        
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingThirdteen">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThirdteen">
                    What if an item I want is out of stock?
                </button>
                </h2>
                <div id="collapseThirdteen" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    If an item you’re interested in is currently out of stock, you can sign up for notifications to be alerted when it becomes available again. Just enter your email on the product page, and we’ll notify you as soon as it’s back in stock.
                </div>
               
            </div> 
         </div><br />
            <div className="accordion-item">
                <h2 className="accordion-header" id="headingFourteen">
                <button className="accordion-button text-dark fw-bold collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFourteen">
                    Can I change my shipping address after placing an order?
                </button>
                </h2>
                <div id="collapseFourteen" className="accordion-collapse collapse"  data-bs-parent="#accordionExampleTwo">
                <div className="accordion-body text-secondary">
                    Please contact our customer support team as soon as possible if you need to change your shipping address after placing an order. We’ll do our best to assist you, though changes may be subject to the order’s processing stage.
                </div>
                </div>
            </div> 
         </div>
         </div>
       </div>
      </div>
    <br /><br />
  

  </>
  )
}

export default FAQAccordianPage