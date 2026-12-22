"""Soundtrack: narration + a quiet generated pad + soft interface sounds. Everything is synthesised here, so nothing is licensed.
Env: WORK (plan.json), VOICE (narration WAVs). Writes WORK/mix.wav (48 kHz stereo) before loudness normalisation."""
import json, os, subprocess
import numpy as np
W, V = os.environ['WORK'], os.environ['VOICE']; P = json.load(open(f'{W}/plan.json')); SR = 48000; N = int(P['total'] * SR); t = np.arange(N) / SR
def load(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ar', str(SR), '-ac', '1', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
voice = np.zeros(N)
for k, a in P['at'].items():
    x = load(f'{V}/{k}.wav').astype(float); n = int(.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); i = int(a * SR); voice[i:i + len(x)] += x
voice *= 10 ** (-20 / 20) / np.sqrt(np.mean(voice[np.abs(voice) > .01] ** 2))
rng = np.random.default_rng(7); note = lambda m: 440 * 2 ** ((m - 69) / 12)
chords = [[45, 52, 59, 60, 64], [41, 48, 57, 60, 67], [48, 55, 59, 64, 67], [43, 50, 57, 59, 62]]; pad = np.zeros((N, 2)); L = 9.0
for c in range(int(P['total'] / L) + 2):
    a = c * L - 1.5; i0, i1 = max(0, int(a * SR)), min(N, int((a + L + 3) * SR))
    if i0 >= i1: continue
    q = t[i0:i1] - a; env = np.clip(q / 3, 0, 1) ** 2 * np.clip((L + 3 - q) / 3, 0, 1) ** 2
    for j, m in enumerate(chords[c % 4]):
        for d, pan in ((-.0016, .3), (.0016, .7)):
            f = note(m) * (1 + d); ph = rng.uniform(0, 6.28); s = sum(np.sin(2 * np.pi * f * h * q + ph * h) / h ** 2.4 for h in (1, 2, 3)) * (1 + .15 * np.sin(2 * np.pi * (.11 + .03 * j) * q + ph)); g = env * (.9 if j == 0 else .55)
            pad[i0:i1, 0] += s * g * (1 - pan); pad[i0:i1, 1] += s * g * pan
pad *= 10 ** (-33 / 20) / np.sqrt(np.mean(pad ** 2))
b = int(.02 * SR); e = np.sqrt(np.convolve(np.pad(voice, (0, b - len(voice) % b)).reshape(-1, b).__pow__(2).mean(1), np.ones(20) / 20, 'same')); speaking = np.interp(t, np.arange(len(e)) * .02, np.clip(e / .03, 0, 1)); pad *= (10 ** (-4 * speaking / 20))[:, None]
fx = np.zeros((N, 2))
def put(a, x, g):
    i = int(a * SR)
    if 0 <= i < N: n = min(len(x), N - i); fx[i:i + n] += (x[:n] * g)[:, None]
q = np.arange(int(.09 * SR)) / SR; click = np.sin(2 * np.pi * 1700 * q) * np.exp(-q * 90) + .5 * np.sin(2 * np.pi * 620 * q) * np.exp(-q * 60)
q = np.arange(int(1.6 * SR)) / SR; thud = np.sin(2 * np.pi * (52 * q + 26 * (1 - np.exp(-q * 9)) / 9)) * np.exp(-q * 3.2) * np.clip(q / .01, 0, 1)
q = np.arange(int(2.4 * SR)) / SR; chime = sum(np.sin(2 * np.pi * note(m) * q) * np.exp(-q * (1.7 + .3 * j)) for j, m in enumerate((69, 76, 81))) * np.clip(q / .03, 0, 1) / 3
def video_time(s, src):  # when a moment of the take appears on screen, mirroring takeTime in stage.js
    B = s['beats']
    for (v0, s0), (v1, s1) in zip(B, B[1:]):
        if s0 <= src <= s1: return v0 + (v1 - v0) * (src - s0) / (s1 - s0) if s1 - s0 >= v1 - v0 else (v0 + src - s0 if src - s0 <= min(.8, s1 - s0) else v1 - (s1 - src))
    return B[-1][0] + src - B[-1][1] if src > B[-1][1] else None
for s in P['scenes']:
    if s['kind'] == 'film':
        T = P['takes'][s['take']]
        for c in T['clicks']:
            v = video_time(s, c[0] - T['marks']['start'])
            if v and s['from'] <= v < s['to']: put(v, click, .05)
    if s['kind'] == 'hook': put(s['cue']['zero'] + .3, thud, .30)
    if s['kind'] in ('brand', 'end'): put(s['from'] + .6, chime, .05)
    if 'chime' in s: put(s['chime'], chime, .07)
mix = voice[:, None] + pad + fx; fade = np.clip(t / .8, 0, 1) * np.clip((P['total'] - t) / 2.2, 0, 1); mix *= np.where(t < 1, np.clip(t / .8, 0, 1), fade)[:, None]
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', f'{W}/mix.wav'], input=mix.astype(np.float32).tobytes(), check=True); print('mix ok', round(np.abs(mix).max(), 3))
