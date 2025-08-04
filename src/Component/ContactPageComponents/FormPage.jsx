import React from 'react'

const FormPage = () => {

    return (
        <>
        <div className='container'>
            <div className='row'>

                <div className='col-lg-6 col-md-12 text-center'>
                    <h1 className='my-5'>Get In Touch</h1>
                    <form className='my-3'>
                        <input type="text" className='my-4 w-75' id="input" placeholder='Your Name' required/>
                        <input type="text" className='my-4  w-75'id="input" placeholder='Your email'required/>
                        <input type="text" className='my-4  w-75'id="input" placeholder='Subject'required/>
                        <textarea  className='my-4  w-75 ' id="inputArea" placeholder='Your message (optional)'></textarea>
                        <br />
                        <button className='btn btn-dark text-light'>Send Message</button>
                    </form>
                </div>
                <div className='col-lg-6 col-md-12' >
                    <div className='my-5' id="ContactMap">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.6968789785233!2d144.94614237530226!3d-37.820568434426065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d5a3ff30273%3A0x40e5d9c9f7c28623!2sMarket%20Skope!5e0!3m2!1sen!2sin!4v1750326819452!5m2!1sen!2sin"></iframe>
                    </div>
                </div>
            </div>
        </div>
        
        </>
    )
}

export default FormPage