let video= document.querySelector("video");
let recordBtnCont = document.querySelector(".recorder-btn-cont");
let recordBtn = document.querySelector(".record-btn");

let recordFlag = false;

let recorder;
let cameraStream;
let chunks=[];

let constraints = {
    audio:true,
    video:true,
}
navigator.mediaDevices.getUserMedia(constraints)
.then((stream) =>{
    cameraStream = stream;
    video.srcObject = stream;
    video.muted = true;
    video.playsInline = true;
    video.play().catch((error) => {
        console.error("Unable to play the camera preview:", error);
    });

    recorder=new MediaRecorder(stream);
    recorder.addEventListener("start", (e) => {
        chunks=[];
    });
    recorder.addEventListener("dataavailable", (e) => {
        chunks.push(e.data);
    });
    recorder.addEventListener("stop",(e)=>{
        let blob= new Blob(chunks, {type: recorder.mimeType});
        let videoURL = URL.createObjectURL(blob);
        video.srcObject = null;
        video.src = videoURL;
        video.muted = false;
        video.play().catch((error) => {
            console.error("Unable to play the recorded video:", error);
        });
        let a= document.createElement('a');
        a.href=videoURL;
        a.download=recorder.mimeType.indexOf("mp4") !== -1 ? "stream.mp4" : "stream.webm";
        a.click();
    })
    recordBtnCont.addEventListener("click", (e) =>{
        if (!recorder) return;

        recordFlag = !recordFlag;
        if(recordFlag){
            video.srcObject = cameraStream;
            video.muted = true;
            video.play().catch((error) => {
                console.error("Unable to play the camera preview:", error);
            });
            recorder.start();
            recordBtn.classList.add("scale-record");
        } else {
            recorder.stop();
            recordBtn.classList.remove("scale-record");
        }
    })
})