"""Narration: one 48 kHz WAV per segment with Kokoro-82M (Apache-2.0, offline). Usage: tts.py MODELS_DIR OUT_DIR [voice] [id,id,...]"""
import json, os, re, sys
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
here = os.path.dirname(os.path.abspath(__file__)); models, out = sys.argv[1:3]; voice = sys.argv[3] if len(sys.argv) > 3 else 'af_heart'
os.makedirs(out, exist_ok=True)
k = Kokoro(f'{models}/kokoro-v1.0.onnx', f'{models}/voices-v1.0.bin')
SAY = [(r'ECHOLOCK', 'Echo-lock'), (r'\b2\.4\b', 'two point four'), (r'\b502\b', 'five hundred and two'), (r'\b36\b', 'thirty-six'), (r'\b12\b', 'twelve'), (r'\bQA\b', 'Q A'), (r'\bJUnit\b', 'J Unit')]
def trim(x, sr):
    a = np.abs(x); i = np.where(a > 0.008)[0]; s = max(0, i[0] - int(.03 * sr)); e = min(len(x), i[-1] + int(.12 * sr)); return x[s:e]
only = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else None
report = json.load(open(f'{out}/durations.json')) if only else {}
for seg in json.load(open(f'{here}/narration.json')):
    if only and seg['id'] not in only: continue
    t = seg.get('say', seg['text'])
    for a, b in SAY: t = re.sub(a, b, t)
    parts = re.split(r'(?<=[.?!])\s+', t); chunks = []; marks = []; pos = 0.0
    for j, s in enumerate(parts):
        x, sr = k.create(s, voice=voice, speed=0.97, lang='en-us'); x = trim(x, sr)
        marks.append([round(pos, 3), round(pos + len(x) / sr, 3)]); chunks.append(x); pos += len(x) / sr
        if j < len(parts) - 1: chunks.append(np.zeros(int(.30 * sr))); pos += .30
    y = np.concatenate(chunks).astype(np.float32); sf.write(f"{out}/{seg['id']}.wav", y, sr)
    report[seg['id']] = {'dur': round(len(y) / sr, 3), 'sentences': marks}
json.dump(report, open(f'{out}/durations.json', 'w'), indent=1); print('speech seconds', round(sum(v['dur'] for v in report.values()), 1)); print({k_: v['dur'] for k_, v in report.items()})
