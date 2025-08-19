
import { FaFilePen } from "react-icons/fa6";
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { Stack } from "@mui/material";
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { Height } from "@mui/icons-material";
import { useState } from "react";
import { getResumeEditHistoryAPI, updateHistoryAPI } from "../services/allAPIs";
import { useEffect } from "react";
import Swal from "sweetalert2";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  overflowY: "auto",

  p: 4,
};

const Edit = ({resumeId ,onUpdate}) => {
  console.log(resumeId);
  const [resumeDetails,setResumeDetails] = useState({
      personalData: {
            name:"",
            jobTitle:"",
            location:"",
            email:"",
            phoneNumber:"",
            gitHub:"",
            linkedIn:"",
            portfolio:""
      },
      education:{
           course:"",
           college:"",
           university:"",
           year:""
      },
      experience:{
          jobRole:"",
          company:"",
          location:"",
          duration:""
      },
          skills:[],
          summary:""
    })
  
  
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const[newSkill, setNewSkill] =useState('');


   useEffect(()=>{
    getResume()
  },[resumeId])

  const getResume = async ()=>{
    const result = await getResumeEditHistoryAPI(resumeId)
    console.log(result.data);
    setResumeDetails(result.data)
    
    
  }

  const updateResume = async()=>{
   try{ const result = await updateHistoryAPI(resumeId,resumeDetails)
    console.log(result);
    if(result.status == 200){
      Swal.fire({
             title: "success",
              icon: "success",
              text:"resume updated successfully",
               draggable: true,
               confirmButtonText:"Back"
              });
          handleClose()
          onUpdate(result.data)

    }else{
      Swal.fire({
             title: "Error",
              icon: "error",
              text:"error",
               draggable: true,
               confirmButtonText:"Back"
              });

    }
   }catch(err){
    console.log(error);
    
   }
    
  }

  const handleAddSkill=()=>{
    if(newSkill){
      setResumeDetails(prevDetailes =>({
        ...prevDetailes,skills:[...prevDetailes.skills,newSkill]
      }));
      setNewSkill('');
    }
  };
 

  return (
    <div>
      <Button onClick={handleOpen}>
        <FaFilePen className='fs-3' />
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h3>Personal Details</h3>
              <div className='d-flex row p-3'>
                <TextField id="standard-basic" label="Full Name" variant="standard" 
                onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,name:e.target.value}})}
                value={resumeDetails?.personalData?.name}/>
                <TextField id="standard-basic" label="Job Title" variant="standard" 
                onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,jobTitle:e.target.value}})}
                value={resumeDetails?.personalData?.jobTitle}/>
                <TextField id="standard-basic" label="Location" variant="standard" 
                onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,location:e.target.value}})}
                value={resumeDetails?.personalData?.location} />
              </div>
            </div>
          </Typography>

          <div>
            <h3>Contact Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Email" variant="standard" value={resumeDetails?.personalData?.email}
              onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,email:e.target.value}})}/>
              <TextField id="standard-basic" label="Phone" variant="standard" value={resumeDetails?.personalData?.phoneNumber}
              onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,phoneNumber:e.target.value}})} />
              <TextField id="standard-basic" label="Github" variant="standard" value={resumeDetails?.personalData?.gitHub}
              onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,gitHub:e.target.value}})} />
              <TextField id="standard-basic" label="Linkedin" variant="standard" value={resumeDetails?.personalData?.linkedIn}
              onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,linkedIn:e.target.value}})}/>
              <TextField id="standard-basic" label="Portfolio" variant="standard" value={resumeDetails?.personalData?.portfolio}
              onChange={e=>setResumeDetails({...resumeDetails,personalData:{...resumeDetails.personalData,portfolio:e.target.value}})} />
            </div>
          </div>

          <div>
            <h3>Educational Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Course Name" variant="standard" value={resumeDetails?.education?.course}
              onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,course:e.target.value}})}/>
              <TextField id="standard-basic" label="Collage Name" variant="standard" value={resumeDetails?.education?.college}
              onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,college:e.target.value}})}/>
              <TextField id="standard-basic" label="University" variant="standard" value={resumeDetails?.education?.university}
              onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,university:e.target.value}})}/>
              <TextField id="standard-basic" label="Year of passout" variant="standard" value={resumeDetails?.education?.year}
              onChange={e=>setResumeDetails({...resumeDetails,education:{...resumeDetails.education,year:e.target.value}})}/>

            </div>
          </div>

          <div>
            <h3>Proffesional Details</h3>
            <div className='d-flex row p-3'>
              <TextField id="standard-basic" label="Job/Internship" variant="standard" value={resumeDetails?.experience?.jobRole}
              onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,jobRole:e.target.value}})} />
              <TextField id="standard-basic" label="Company Name" variant="standard" value={resumeDetails?.experience?.company} 
               onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,company:e.target.value}})} />
              <TextField id="standard-basic" label="Location" variant="standard" value={resumeDetails?.experience?.location} 
               onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,location:e.target.value}})} />
              <TextField id="standard-basic" label="Duration" variant="standard" value={resumeDetails?.experience?.duration}
               onChange={e=>setResumeDetails({...resumeDetails,experience:{...resumeDetails.experience,duration:e.target.value}})} />

            </div>
          </div>

          <div>
            <h3>Skills</h3>
            <Box sx={{ width: "100%" }}>
              <Stack spacing={2}>
                <TextField id="standard-basic" label="Add Skill" variant="standard"
                value={newSkill}
                onChange={e=>setNewSkill(e.target.value)} />
                <Button 
                onClick={handleAddSkill}variant='text' sx={{ maxWidth: '40px' }}>ADD
                </Button>
              </Stack>
             
                <h5>Selected skills</h5>
               {resumeDetails?.skills?.length>0
               ? resumeDetails?.skills?.map((item,index)=>(
                <Button variant="outlined" size="small">
                  {item}
                </Button>
               )):""}
              
            </Box>
          </div>



          <div>
            <h3>Proffessional Summary</h3>
            <div className='d-flex row p-3'>
              <TextField
                id="standard-multiline-static"
                label="Write a short summary of yourself"
                multiline
                rows={4}
                //defaultValue="I am a proffessional fullstack developer with hands on experience in react,node,...."
                variant="standard" value={resumeDetails?.summary} 
                onChange={e=>setResumeDetails({...resumeDetails,summary:e.target.value})}/>
            </div>
          </div>

          <div className="d-flex justify-content-center mt-3">
            <Button variant="contained" onClick={updateResume}>Update</Button>
          </div>

        </Box>
      </Modal>
    </div>
  )
}

export default Edit