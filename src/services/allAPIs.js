import {serverURL} from "./serverURL";
import {commonAPI} from "./commonAPI";

//...1 )add resume details to the server -POST  -reqBody
export const addResumeAPI = async (reqBody)=>{
    return await commonAPI('post',`${serverURL}/resumes`,reqBody)
}


//...2 )history added to the server
export const addResumeHistoryAPI = async (reqBody)=>{
    return await commonAPI('post',`${serverURL}/history`,reqBody)
}

//...3 )get history from browser using get 
export const getResumeHistoryAPI = async ()=>{
    return await commonAPI('get',`${serverURL}/history`,"")
}

// delete history from the server
export const deleteResumeHistoryAPI = async (id)=>{
    return await commonAPI('delete',`${serverURL}/history/${id}`,"");
}

//get resume edit from the server
export const getResumeEditHistoryAPI = async (id)=>{
    return await commonAPI('get',`${serverURL}/history/${id}`,"");

}

//edit resume history
export const updateHistoryAPI = async (id,reqBody)=>{
    return await commonAPI('put',`${serverURL}/history/${id}`,reqBody);

}

