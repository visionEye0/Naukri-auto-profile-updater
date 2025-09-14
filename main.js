const axios = require("axios")
require('dotenv').config()


const configuration = {
    authorization: process.env.AUTHORIZATION,
    profileId: process.env.PROFILE_ID
}

async function updateResumeHeadline(resumeHeadline){
    const url = "https://www.naukri.com/cloudgateway-mynaukri/resman-aggregator-services/v1/users/self/fullprofiles";

    const headers = {
      "Host": "www.naukri.com",
      "Cookie": "test=naukri.com; is_login=1;",
      "Appid": "105",
      "Authorization": configuration.authorization,
      "Sec-Ch-Ua-Platform": "\"Linux\"",
      "X-Http-Method-Override": "PUT",
      "Systemid": "Naukri",
      "Clientid": "d3skt0p",
      "Sec-Ch-Ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Brave\";v=\"138\"",
      "Sec-Ch-Ua-Mobile": "?0",
      "X-Requested-With": "XMLHttpRequest",
      "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
      "Accept": "application/json",
      "Content-Type": "application/json",
      "Sec-Gpc": "1",
      "Accept-Language": "en-US,en;q=0.7",
      "Origin": "https://www.naukri.com",
      "Sec-Fetch-Site": "same-origin",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Dest": "empty",
      "Referer": "https://www.naukri.com/mnjuser/profile?id=&altresid&action=modalOpen",
      "Accept-Encoding": "gzip, deflate, br",
      "Priority": "u=1, i"
    };
    
    const data = {
      profile: {
        resumeHeadline: resumeHeadline
      },
      profileId: configuration.profileId
    };

    try {
        const response = await axios.post(url, data, { headers })
    } catch (error) {
        console.log("error = ", error)
    }
    
}



async function main(){
  let resumeHeadline = "Seasoned professional with almost 4 years of experience. Expert in React.js, Node.js, Python, Mongodb, MySQL, Docker, Kubernetes, AWS, Azure & Owasp Top 10"

  const timeInSecondsBetweenEachCall = 10
  //For updating the profile, we'll remove and add Azure on each call

  const intervalId = setInterval(()=>{
    if(resumeHeadline.includes("Azure")){
        resumeHeadline = "Seasoned professional with almost 4 years of experience. Expert in React.js, Node.js, Python, Mongodb, MySQL, Docker, Kubernetes, AWS & Owasp Top 10"
    }
    else{
        resumeHeadline = "Seasoned professional with almost 4 years of experience. Expert in React.js, Node.js, Python, Mongodb, MySQL, Docker, Kubernetes, AWS, Azure & Owasp Top 10"
    }

    console.log("Resume Headline Update Request Sent !!")
    updateResumeHeadline(resumeHeadline)
  }, timeInSecondsBetweenEachCall * 1000)

//   await updateResumeHeadline(resumeHeadline)
}


main()