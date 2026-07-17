const API_URL = "https://909m60eojc.execute-api.ap-south-1.amazonaws.com/upload";

const imageInput = document.getElementById("imageInput");
const dropArea = document.getElementById("dropArea");

const originalImage = document.getElementById("originalImage");
const resizedImage = document.getElementById("resizedImage");

const originalPlaceholder = document.getElementById("originalPlaceholder");
const resizedPlaceholder = document.getElementById("resizedPlaceholder");

const loader = document.getElementById("loader");
const downloadBtn = document.getElementById("downloadBtn");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");


// -------------------------------
// Click Upload
// -------------------------------

dropArea.addEventListener("click", () => {
    imageInput.click();
});

imageInput.addEventListener("change", () => {

    if(imageInput.files.length>0){

        uploadImage(imageInput.files[0]);

    }

});


// -------------------------------
// Drag & Drop
// -------------------------------

dropArea.addEventListener("dragover",(e)=>{

    e.preventDefault();

    dropArea.style.borderColor="#00d4ff";

});

dropArea.addEventListener("dragleave",()=>{

    dropArea.style.borderColor="#38bdf8";

});

dropArea.addEventListener("drop",(e)=>{

    e.preventDefault();

    dropArea.style.borderColor="#38bdf8";

    if(e.dataTransfer.files.length>0){

        uploadImage(e.dataTransfer.files[0]);

    }

});


// -------------------------------
// Upload Image
// -------------------------------

async function uploadImage(file){

    try{

        originalPlaceholder.style.display="none";

        originalImage.style.display="block";

        originalImage.src=URL.createObjectURL(file);

        resizedImage.style.display="none";

        resizedPlaceholder.style.display="block";

        loader.classList.remove("hidden");

        progressFill.style.width="0%";

        progressText.innerHTML="0%";

        // Get Upload URL

        const response=await fetch(
            API_URL + "?filename=" + encodeURIComponent(file.name)
        );

        if(!response.ok){

            throw new Error("Unable to get Upload URL");

        }

        const data=await response.json();

        const uploadUrl=data.uploadUrl;

        const resizedUrl=data.resizedImageUrl;

        await uploadToS3(uploadUrl,file);

        waitForImage(resizedUrl);

    }

    catch(err){

        console.error(err);

        loader.classList.add("hidden");

        alert("Upload Failed");

    }

}



// -------------------------------
// Upload to S3
// -------------------------------

function uploadToS3(uploadUrl,file){

    return new Promise((resolve,reject)=>{

        const xhr=new XMLHttpRequest();

        xhr.open("PUT",uploadUrl,true);

        xhr.upload.onprogress=function(e){

            if(e.lengthComputable){

                const percent=Math.round((e.loaded/e.total)*100);

                progressFill.style.width=percent+"%";

                progressText.innerHTML=percent+"%";

            }

        };

        xhr.onload=function(){

            if(xhr.status===200){

                resolve();

            }

            else{

                reject(xhr.responseText);

            }

        };

        xhr.onerror=function(){

            reject("Network Error");

        };

        xhr.send(file);

    });

}



// -------------------------------
// Wait for Resized Image
// -------------------------------

function waitForImage(url){

    let tries=0;

    const timer=setInterval(()=>{

        tries++;

        const img=new Image();

        img.onload=function(){

            clearInterval(timer);

            loader.classList.add("hidden");

            resizedPlaceholder.style.display="none";

            resizedImage.src=url+"?t="+new Date().getTime();

            resizedImage.style.display="block";

            downloadBtn.href=url;

            downloadBtn.classList.remove("hidden");

        };

        img.onerror=function(){

            if(tries>=20){

                clearInterval(timer);

                loader.classList.add("hidden");

                alert("Image processing timed out.");

            }

        };

        img.src=url+"?t="+new Date().getTime();

    },2000);

}