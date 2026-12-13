"""Versione con inquadrature ravvicinate: una macchina da presa virtuale per ogni scena."""
import sys, os, subprocess, time, math
sys.path.insert(0, os.path.dirname(__file__))
import draw
from scenes import *

OUT = '/home/claude/video/out2'
os.makedirs(OUT, exist_ok=True)

def lerp(a, b, u): return a + (b - a) * u
def mix(p, q, u):
    u = ease(u); return tuple(lerp(a, b, u) for a, b in zip(p, q))

# each camera returns (cx, cy, zoom): the point at the centre of the frame and the magnification
def cam_title(t): return (640, 360, 1.0 + 0.12 * t / 5)
def cam_piazza(t):
    x = 140 + 420 * clamp(t / 4.0)
    if t < 4.3: return (x + 20, 470, 1.9)
    if t < 5.6: return mix((x + 20, 470, 1.9), (x + 25, 440, 3.0), (t - 4.3) / 1.0)
    return (x + 25, 440, 3.0 + 0.1 * (t - 5.6))
def cam_office(t):
    if t < 3.0: return mix((560, 430, 1.8), (600, 420, 2.2), t / 3.0)
    if t < 4.4: return (915, 452, 4.0)                      # cut: close-up on the phone buzzing
    return mix((530, 410, 2.6), (530, 405, 3.0), (t - 4.4) / 1.6)  # cut: her face
def cam_study(t):
    if t < 3.0: return mix((660, 440, 1.8), (660, 420, 2.2), t / 3.0)
    if t < 4.4: return (895, 452, 4.0)
    return mix((650, 410, 2.6), (650, 405, 3.0), (t - 4.4) / 1.6)
def cam_bike(t):
    bx = 300 + 300 * ease(t / 5.5)
    if t < 4.6: return (bx + 10, 530, 1.9)
    return mix((bx + 10, 530, 1.9), (bx + 10, 480, 2.8), (t - 4.6) / 1.0)
def cam_chat(t): return mix((640, 300, 1.15), (640, 380, 1.3), t / 9)
def cam_app(t):
    # start on the phone, then visit each friend as they order, end on the full list
    stops = [(0, (640, 330, 1.25)), (1.0, (300, 250, 1.9)), (2.8, (300, 560, 1.9)), (4.6, (980, 250, 1.9)), (6.4, (980, 560, 1.9)), (8.0, (640, 400, 1.35))]
    for i in range(len(stops) - 1):
        t0, a = stops[i]; t1, b = stops[i + 1]
        if t < t1: return mix(a, b, (t - t0) / min(0.8, t1 - t0)) if t > t0 else a
    return stops[-1][1]
def cam_order(t):
    if t < 4.0: return mix((640, 300, 1.3), (640, 330, 1.35), t / 4)
    return mix((640, 330, 1.35), (640, 360, 1.25), (t - 4) / 4)
def cam_rider(t):
    sx = 300 + 180 * math.sin(t * 0.4)
    return (sx + 40, 560, 1.9)
def cam_house(t):
    if t < 2.4: return mix((640, 360, 1.0), (560, 520, 1.6), t / 2.4)
    return mix((560, 520, 1.6), (640, 520, 2.6), (t - 2.4) / 1.4)
def cam_party(t):
    if t < 3.0: return mix((560, 420, 2.0), (600, 430, 2.2), t / 3)
    if t < 6.0: return mix((880, 420, 2.0), (880, 430, 2.3), (t - 3) / 3)
    return mix((740, 500, 1.6), (740, 420, 1.15), (t - 6) / 2.5)
def cam_end(t): return (640, 360, 1.0)

CAMS = {'01_title': cam_title, '02_piazza': cam_piazza, '03_office': cam_office, '04_study': cam_study, '05_bike': cam_bike, '06_chat': cam_chat,
        '07_app': cam_app, '08_order': cam_order, '09_rider': cam_rider, '10_house': cam_house, '11_party': cam_party, '12_end': cam_end}

def frame(ctx, f, cam, t):
    cx, cy, z = cam(t)
    hw, hh = W / (2 * z), H / (2 * z)
    cx = clamp(cx, hw, W - hw); cy = clamp(cy, hh, H - hh)
    draw.DEFER = []
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.translate(-cx, -cy)
    f(ctx, t)
    ctx.restore()
    q = draw.DEFER; draw.DEFER = None
    for d in q: d(ctx)

def still(name, t):
    T, f = dict(SCENES)[name]()
    s, c = surface(); c.set_source_rgb(0, 0, 0); c.paint(); frame(c, f, CAMS[name], t); s.flush()
    p = f'{OUT}/still_{name}_{t:.1f}.png'; s.write_to_png(p); return p

def render_scene(name):
    T, f = dict(SCENES)[name]()
    n = int(round(T * FPS)); tmp = f'{OUT}/{name}.tmp.mp4'; final = f'{OUT}/{name}.mp4'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
    s, c = surface()
    for i in range(n):
        c.save(); c.set_operator(cairo.OPERATOR_SOURCE); c.set_source_rgba(0, 0, 0, 1); c.paint(); c.restore()
        frame(c, f, CAMS[name], i / FPS); s.flush(); p.stdin.write(bytes(s.get_data()))
    p.stdin.close()
    if p.wait() == 0: os.replace(tmp, final)
    return T

if __name__ == '__main__':
    if sys.argv[1] == 'stills':
        for a in sys.argv[2:]: print(still(a.split('@')[0], float(a.split('@')[1])))
    else:
        for nm in sys.argv[2:]:
            t0 = time.time(); T = render_scene(nm); print(nm, T, 's in', round(time.time() - t0, 1))
