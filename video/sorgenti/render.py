import sys, os, subprocess, time
sys.path.insert(0, os.path.dirname(__file__))
from scenes import *

OUT = '/home/claude/video/out'
os.makedirs(OUT, exist_ok=True)

def stills(picks):
    """picks: list of (scene_name, t). Saves a contact sheet."""
    built = {}
    tiles = []
    for name, t in picks:
        if name not in built:
            built[name] = dict(SCENES)[name]()
        T, f = built[name]
        s, c = surface(); f(c, t); s.flush()
        p = f'{OUT}/still_{name}_{t:.1f}.png'; s.write_to_png(p); tiles.append(p)
    return tiles

def render_scene(name):
    T, f = dict(SCENES)[name]()
    n = int(round(T * FPS))
    tmp = f'{OUT}/{name}.tmp.mp4'; final = f'{OUT}/{name}.mp4'
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', str(FPS), tmp], stdin=subprocess.PIPE)
    s, c = surface()
    for i in range(n):
        t = i / FPS
        c.save(); c.set_operator(cairo.OPERATOR_SOURCE); c.set_source_rgba(0, 0, 0, 1); c.paint(); c.restore()
        f(c, t); s.flush()
        p.stdin.write(bytes(s.get_data()))
    p.stdin.close()
    if p.wait() == 0: os.replace(tmp, final)
    return T

if __name__ == '__main__':
    if sys.argv[1] == 'stills':
        picks = [(a.split('@')[0], float(a.split('@')[1])) for a in sys.argv[2:]]
        print('\n'.join(stills(picks)))
    elif sys.argv[1] == 'scene':
        for nm in sys.argv[2:]:
            t0 = time.time(); T = render_scene(nm); print(nm, T, 's in', round(time.time() - t0, 1))
