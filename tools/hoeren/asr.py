import subprocess, numpy as np, sys, json
from faster_whisper import WhisperModel
M = None
def load(path):
    raw = subprocess.run(['ffmpeg','-v','quiet','-i',path,'-f','f32le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw, np.float32)
def model():
    global M
    if M is None: M = WhisperModel("small", device="cpu", compute_type="int8", download_root="/home/claude/voices/whisper")
    return M
def transcribe(path, prompt=None):
    segs,_ = model().transcribe(load(path), language='de', beam_size=5, initial_prompt=prompt)
    return ' '.join(s.text.strip() for s in segs)
if __name__ == '__main__':
    for f in sys.argv[1:]: print(f.split('/')[-1], '|', transcribe(f))
