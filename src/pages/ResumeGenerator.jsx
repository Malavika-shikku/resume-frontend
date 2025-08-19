import React from 'react'
import { IoDocumentText } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import {Link} from "react-router-dom";
import Button from '@mui/material/Button';


const ResumeGenerator = () => {
  return (
    <div>
      <div className='row my-5 d-flex justify-content-evenly'>
        <h3 className='text-center my-5'>Create a Job-Winning Resume in minutes</h3>
        <div className='col-4 border shadow p-5 text-center'>
        <IoDocumentText className='fs-1 my-3 text-primary' />
        <h4>Add Your Information</h4>
        <p>Add pre-written examples to each other</p>
        <h5>Step 1</h5>
        </div>
        <div className='col-4 border  shadow p-5 text-center'>
        <FaFileDownload className='fs-1 my-3 text-danger' />
        <h4>Download Your Resume</h4>
        <p>Download and start applying</p>
        <h5>Step 2</h5>
        </div>
      </div>

      <div>
      <div className='d-flex justify-content-center mb-3'>
        <Link to={'/form'}>
              <Button sx={{backgroundColor:'  rgb(3, 25, 81)'}}variant="contained">Let's Start</Button>
        </Link>
      </div>
   </div>
    </div>

   
  )
}

export default ResumeGenerator