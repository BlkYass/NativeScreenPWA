let mediaRecorder;
let recordedChunks = [];

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const preview = document.getElementById("preview");
const downloadLink = document.getElementById("downloadLink");

startBtn.addEventListener("click", async () => {
  try {
    recordedChunks = [];

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user" // front camera (change to "environment" for back)
      },
      audio: true
    });

    preview.srcObject = stream;

    mediaRecorder = new MediaRecorder(stream, {
      mimeType: "video/webm"
    });

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunks.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);

      downloadLink.href = url;
      downloadLink.download = "camera_recording.webm";
      downloadLink.style.display = "block";
    };

    mediaRecorder.start();

    startBtn.disabled = true;
    stopBtn.disabled = false;

  } catch (err) {
    alert("Permission denied or camera not available.");
    console.error(err);
  }
});

stopBtn.addEventListener("click", () => {
  if (mediaRecorder && mediaRecorder.state !== "inactive") {
    mediaRecorder.stop();

    preview.srcObject.getTracks().forEach(track => track.stop());

    startBtn.disabled = false;
    stopBtn.disabled = true;
  }
});
