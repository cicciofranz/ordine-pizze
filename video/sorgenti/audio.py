import numpy as np, wave
SR = 44100
DUR = [5, 7, 6, 6, 7, 9, 10, 8, 7, 6, 9, 7]
TOTAL = sum(DUR)
start = np.cumsum([0] + DUR[:-1])
N = int(TOTAL * SR)
mix = np.zeros((N, 2))

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i >= N: return
    l = np.sqrt(0.5 * (1 - pan)); r = np.sqrt(0.5 * (1 + pan))
    mix[i:j, 0] += sig[:j - i] * gain * l
    mix[i:j, 1] += sig[:j - i] * gain * r

def note_f(m): return 440 * 2 ** ((m - 69) / 12)

def pluck(m, dur=0.9, bright=0.35):
    t = np.arange(int(dur * SR)) / SR; f = note_f(m)
    s = np.sin(2 * np.pi * f * t) + bright * np.sin(4 * np.pi * f * t) + 0.12 * np.sin(6 * np.pi * f * t)
    env = np.minimum(1, t / 0.008) * np.exp(-t * 4.2)
    return s * env

def pad(ms, dur):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * note_f(m) * t) + 0.3 * np.sin(2 * np.pi * note_f(m) * 2.003 * t) for m in ms)
    env = np.minimum(1, t / 0.4) * np.minimum(1, (dur - t) / 0.4)
    return s * env / len(ms)

def bell(f, dur=0.8):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t) + 0.25 * np.sin(2 * np.pi * f * 5.4 * t)
    return s * np.exp(-t * 6) * np.minimum(1, t / 0.003)

def jingle(dur=0.12):
    n = int(dur * SR); rnd = np.random.default_rng(1)
    x = rnd.standard_normal(n); x = np.diff(np.concatenate([[0], x]))
    t = np.arange(n) / SR
    return x * np.exp(-t * 40)

# ---- music: F major, I-vi-IV-V (F Dm Bb C), 100 bpm, gentle and festive
bpm = 100; beat = 60 / bpm
chords = [(53, [65, 69, 72]), (50, [62, 65, 69]), (46, [58, 62, 65]), (48, [60, 64, 67])]
melody = [77, 76, 74, 72, 74, 76, 77, None, 74, 72, 70, 69, 70, 72, 74, None]
b = 0; t = 0.0
while t < TOTAL - 1:
    root, tri = chords[(b // 4) % 4]
    if b % 4 == 0:
        add(pad([m - 12 for m in tri], beat * 4), t, 0.10)
        add(pluck(root - 12, 1.4, 0.2), t, 0.30)
    if b % 4 == 2: add(pluck(root - 12 + 7, 1.0, 0.2), t, 0.18)
    for k, m in enumerate(tri + [tri[1]]):
        add(pluck(m, 0.7), t + k * beat / 2 * 0.5 + (beat / 2 if k > 1 else 0) * 0, 0.08, pan=-0.3 + 0.2 * k)
    if b % 2 == 1: add(jingle(), t, 0.05, 0.4); add(jingle(), t + beat / 2, 0.03, 0.4)
    mel = melody[b % 16]
    if mel and 13 < t < TOTAL - 9:
        add(pluck(mel, 0.6, 0.5), t, 0.07, 0.2)
    b += 1; t += beat

# ---- sound effects
def ding(): return bell(1318.5, 0.6) * 0.7 + np.concatenate([np.zeros(int(0.09 * SR)), bell(1760, 0.6)])[:int(0.6 * SR)] * 0.6
def pop():
    t = np.arange(int(0.12 * SR)) / SR; f = 600 + 900 * t / 0.12
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30)
def doorbell(): return np.concatenate([bell(659.3, 0.7)[:int(0.45 * SR)], bell(523.3, 1.0)])

S = dict(zip(['title', 'piazza', 'office', 'study', 'bike', 'chat', 'app', 'order', 'rider', 'house', 'party', 'end'], start))
for sc, tt in [('piazza', 4.1), ('office', 3.0), ('study', 3.0), ('bike', 4.8)]: add(ding(), S[sc] + tt, 0.35)
for tt in (0.8, 2.0, 2.9, 3.8, 6.2): add(ding(), S['chat'] + tt, 0.25)
for tt in (1.6, 3.4, 5.2, 7.0): add(pop(), S['app'] + tt, 0.35)
for tt in (0.5,): add(ding(), S['order'] + tt, 0.25)
for tt in (4.8, 5.6, 6.6): add(pop(), S['order'] + tt, 0.3)
add(doorbell(), S['house'] + 3.0, 0.4)
for k in range(6): add(bell(1568 + k * 220, 0.5), S['party'] + 4.5 + k * 0.08, 0.12)
# scooter hum
t = np.arange(int(7 * SR)) / SR
hum = (np.sin(2 * np.pi * 95 * t) + 0.5 * np.sin(2 * np.pi * 190 * t)) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * t))
add(hum * np.minimum(1, t / 0.5) * np.minimum(1, (7 - t) / 0.5), S['rider'], 0.035)

# master
fade_in = np.minimum(1, np.arange(N) / (1.0 * SR)); fade_out = np.minimum(1, (N - np.arange(N)) / (2.5 * SR))
mix *= (fade_in * fade_out)[:, None]
mix /= np.max(np.abs(mix)) / 0.7
pcm = (mix * 32767).astype(np.int16)
with wave.open('/home/claude/video/out/audio.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('audio', TOTAL, 's')
