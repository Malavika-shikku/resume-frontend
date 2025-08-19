import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { MdPhoneAndroid } from "react-icons/md";
import { BsWhatsapp } from "react-icons/bs";
import { FiInstagram } from "react-icons/fi";
import { FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg text-center text-light p-5 '>
      <h4>Contact Us</h4>
      <h6 className='mt-4'><MdOutlineEmail className='fs-4'/>rBuilder@gmail.com</h6>
      <h6><MdPhoneAndroid className='fs-4' />9876543210</h6>
      <br/>
      <h5>Connect With Us</h5>
      <div className='d-flex justify-content-center alighn-items-center'>
        {/*icons*/}
        <BsWhatsapp  className='fs-4 me-3'/>
        <FiInstagram className='fs-4 me-3' />
        <FaLinkedin className='fs-4 me-3' />
      </div>
      <p className='mt-3'>Designed & built with ❤️ using React</p>
    </div>
  )
}

export default Footer