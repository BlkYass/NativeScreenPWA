let mediaRecorder;
let recordedChunks = [];

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const preview = document.getElementById('preview');
const downloadLink = document.getElementById('downloadLink');

startBtn.addEventListener('click', async () => {
  startBtn.disabled = true;
  stopBtn.disabled = false;

  // Request screen
  const screenStream = await navigator.mediaDevices.getDisplayMedia({
    video: { width: 1280, height: 720 },
    audio: true // note: system audio capture may not work on mobile browsers
  });

  // Request camera + mic
  const camStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

  // Combine streams
  const combinedStream = new MediaStream([
    ...screenStream.getVideoTracks(),
    ...camStream.getVideoTracks(),
    ...screenStream.getAudioTracks(),
    ...camStream.getAudioTracks()
  ]);

  preview.srcObject = combinedStream;

  // Record
  mediaRecorder = new MediaRecorder(combinedStream, { mimeType: 'video/webm' });
  mediaRecorder.ondataavailable = e => recordedChunks.push(e.data);
  mediaRecorder.onstop = saveRecording;
  mediaRecorder.start();
});

stopBtn.addEventListener('click', () => {
  startBtn.disabled = false;
  stopBtn.disabled = true;
  mediaRecorder.stop();
});

function saveRecording() {
  const blob = new Blob(recordedChunks, { type: 'video/webm' });
  const url = URL.createObjectURL(blob);
  downloadLink.href = url;
  downloadLink.download = 'recording.webm';
  downloadLink.classList.remove('hidden');
  recordedChunks = [];
}
