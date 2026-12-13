import math, random
import cairocffi as cairo

W, H, FPS = 1280, 720, 30
FONT = 'Poppins'

def hexc(h, a=1.0):
    h = h.lstrip('#')
    if len(h) == 3: h = ''.join(ch * 2 for ch in h)
    return (int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255, a)

def src(ctx, h, a=1.0):
    ctx.set_source_rgba(*hexc(h, a))

def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))

def ease(t):
    t = clamp(t)
    return t * t * (3 - 2 * t)

def back(t):  # ease-out with small overshoot
    t = clamp(t); c = 1.6
    return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2

def rr(ctx, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path()

def circle(ctx, x, y, r, col, a=1.0):
    ctx.arc(x, y, r, 0, 2 * math.pi); src(ctx, col, a); ctx.fill()

def text(ctx, s, x, y, size, col='#ffffff', weight='bold', align='left', a=1.0, font=FONT):
    ctx.select_font_face(font, cairo.FONT_SLANT_NORMAL,
                         cairo.FONT_WEIGHT_BOLD if weight == 'bold' else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size)
    ext = ctx.text_extents(s)
    if align == 'center': x -= ext[4] / 2
    elif align == 'right': x -= ext[4]
    src(ctx, col, a); ctx.move_to(x, y); ctx.show_text(s)
    return ext[4]

def text_w(ctx, s, size, weight='bold'):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD if weight == 'bold' else cairo.FONT_WEIGHT_NORMAL)
    ctx.set_font_size(size); return ctx.text_extents(s)[4]

def wrap(ctx, s, size, maxw, weight='normal'):
    words, lines, cur = s.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if text_w(ctx, t, size, weight) > maxw and cur:
            lines.append(cur); cur = w
        else: cur = t
    if cur: lines.append(cur)
    return lines

def vgrad(ctx, x, y, w, h, stops):
    g = cairo.LinearGradient(0, y, 0, y + h)
    for o, c in stops: g.add_color_stop_rgba(o, *hexc(c))
    ctx.rectangle(x, y, w, h); ctx.set_source(g); ctx.fill()

def surface():
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(s); c.set_line_join(cairo.LINE_JOIN_ROUND); c.set_line_cap(cairo.LINE_CAP_ROUND)
    return s, c

# ----------------------------------------------------------------- scenery
def stars(ctx, t, n=70, seed=3, top=0, bottom=330):
    rnd = random.Random(seed)
    for i in range(n):
        x, y = rnd.uniform(0, W), rnd.uniform(top, bottom)
        tw = 0.55 + 0.45 * math.sin(t * rnd.uniform(1.5, 3.5) + i)
        circle(ctx, x, y, rnd.uniform(0.8, 2.0), '#ffffff', 0.85 * tw)

def moon(ctx, x, y, r=34):
    circle(ctx, x, y, r * 2.2, '#fff6d8', 0.08)
    circle(ctx, x, y, r, '#fff3cf')
    circle(ctx, x + r * 0.35, y - r * 0.15, r * 0.22, '#efe2b6', 0.8)
    circle(ctx, x - r * 0.3, y + r * 0.3, r * 0.14, '#efe2b6', 0.8)

def hill(ctx, base, amp, freq, phase, col, a=1.0, off=0):
    ctx.move_to(-10, H + 10)
    for x in range(-10, W + 20, 10):
        xx = x + off
        y = base - amp * (0.6 * math.sin(xx * freq + phase) + 0.4 * math.sin(xx * freq * 2.3 + phase * 1.7))
        ctx.line_to(x, y)
    ctx.line_to(W + 10, H + 10); ctx.close_path(); src(ctx, col, a); ctx.fill()

def hill_y(x, base, amp, freq, phase, off=0):
    xx = x + off
    return base - amp * (0.6 * math.sin(xx * freq + phase) + 0.4 * math.sin(xx * freq * 2.3 + phase * 1.7))

def cypress(ctx, x, yb, h, col='#1f3b2a', w=None):
    w = w or h * 0.22
    ctx.move_to(x, yb - h)
    ctx.curve_to(x + w * 0.9, yb - h * 0.6, x + w * 0.7, yb - h * 0.1, x, yb)
    ctx.curve_to(x - w * 0.7, yb - h * 0.1, x - w * 0.9, yb - h * 0.6, x, yb - h)
    src(ctx, col); ctx.fill()

def farmhouse_small(ctx, x, yb, s=1.0, wall='#d9b77f', lit=False):
    w, h = 70 * s, 40 * s
    src(ctx, wall); ctx.rectangle(x, yb - h, w, h); ctx.fill()
    src(ctx, '#a9502f'); ctx.move_to(x - 6 * s, yb - h); ctx.line_to(x + w / 2, yb - h - 18 * s); ctx.line_to(x + w + 6 * s, yb - h); ctx.close_path(); ctx.fill()
    src(ctx, wall); ctx.rectangle(x + w * 0.7, yb - h - 28 * s, 16 * s, 28 * s); ctx.fill()
    src(ctx, '#a9502f'); ctx.rectangle(x + w * 0.7 - 2 * s, yb - h - 32 * s, 20 * s, 5 * s); ctx.fill()
    for i in range(3):
        src(ctx, '#ffd27a' if lit else '#6b4b32'); ctx.rectangle(x + 10 * s + i * 20 * s, yb - h + 12 * s, 8 * s, 10 * s); ctx.fill()

def dome(ctx, x, yb, s=1.0, col='#c96f3b', dark=False):
    # an octagonal Tuscan-style dome with lantern (generic, not a specific building)
    base = '#e9d8b4' if not dark else '#3a3350'
    src(ctx, base); ctx.rectangle(x - 70 * s, yb - 60 * s, 140 * s, 60 * s); ctx.fill()
    src(ctx, base); ctx.rectangle(x - 55 * s, yb - 85 * s, 110 * s, 26 * s); ctx.fill()
    ctx.move_to(x - 52 * s, yb - 85 * s)
    ctx.curve_to(x - 52 * s, yb - 150 * s, x - 14 * s, yb - 175 * s, x, yb - 178 * s)
    ctx.curve_to(x + 14 * s, yb - 175 * s, x + 52 * s, yb - 150 * s, x + 52 * s, yb - 85 * s)
    ctx.close_path(); src(ctx, col if not dark else '#2d2742'); ctx.fill()
    src(ctx, '#ffffff', 0.55 if not dark else 0.15); ctx.set_line_width(2.2 * s)
    for dx in (-26, 0, 26):
        ctx.move_to(x + dx * s, yb - 85 * s); ctx.curve_to(x + dx * 0.9 * s, yb - 140 * s, x + dx * 0.4 * s, yb - 168 * s, x, yb - 176 * s); ctx.stroke()
    src(ctx, base); ctx.rectangle(x - 8 * s, yb - 200 * s, 16 * s, 24 * s); ctx.fill()
    ctx.move_to(x - 9 * s, yb - 200 * s); ctx.line_to(x, yb - 214 * s); ctx.line_to(x + 9 * s, yb - 200 * s); ctx.close_path(); ctx.fill()

def tower(ctx, x, yb, s=1.0, col='#d8b98a', dark=False):
    c = col if not dark else '#2f2a45'
    src(ctx, c); ctx.rectangle(x - 18 * s, yb - 230 * s, 36 * s, 230 * s); ctx.fill()
    ctx.rectangle(x - 24 * s, yb - 250 * s, 48 * s, 24 * s); ctx.fill()
    for i in range(5):
        ctx.rectangle(x - 24 * s + i * 10.5 * s, yb - 258 * s, 6 * s, 8 * s); ctx.fill()
    ctx.rectangle(x - 8 * s, yb - 290 * s, 16 * s, 40 * s); ctx.fill()
    ctx.move_to(x - 11 * s, yb - 290 * s); ctx.line_to(x, yb - 306 * s); ctx.line_to(x + 11 * s, yb - 290 * s); ctx.close_path(); ctx.fill()
    src(ctx, '#ffd27a' if dark else '#7a5a3a'); circle(ctx, x, yb - 238 * s, 6 * s, '#ffd27a' if dark else '#6b4b32')

def skyline(ctx, yb, dark=False, lights=None, t=0):
    rnd = random.Random(11)
    x = -20
    while x < W + 40:
        w = rnd.randint(60, 120); h = rnd.randint(70, 150)
        col = rnd.choice(['#d9a066', '#e8c48f', '#cf8a5a', '#e7d3a8', '#c9774e']) if not dark else rnd.choice(['#2a2440', '#312a4a', '#262039'])
        src(ctx, col); ctx.rectangle(x, yb - h, w, h); ctx.fill()
        src(ctx, '#a9502f' if not dark else '#1f1a30'); ctx.move_to(x - 4, yb - h); ctx.line_to(x + w / 2, yb - h - 16); ctx.line_to(x + w + 4, yb - h); ctx.close_path(); ctx.fill()
        for r in range(int(h / 30)):
            for c in range(int(w / 26)):
                lit = rnd.random() < (0.55 if dark else 0.0)
                src(ctx, '#ffd27a' if lit else ('#7a5a3a' if not dark else '#3d3658'), 0.9)
                ctx.rectangle(x + 8 + c * 26, yb - h + 14 + r * 30, 9, 14); ctx.fill()
        x += w + rnd.randint(-6, 4)

def string_lights(ctx, x0, y0, x1, y1, sag, n, t, seed=1, r=4.5):
    cols = ['#ff5a5a', '#ffd45a', '#5ad1ff', '#7dff8a', '#ff9df2']
    ctx.set_line_width(1.6); src(ctx, '#2b2b2b', 0.8)
    ctx.move_to(x0, y0)
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2 + sag
    ctx.curve_to(mx, my, mx, my, x1, y1); ctx.stroke()
    for i in range(1, n):
        u = i / n
        x = (1 - u) ** 2 * x0 + 2 * (1 - u) * u * mx + u * u * x1
        y = (1 - u) ** 2 * y0 + 2 * (1 - u) * u * my + u * u * y1
        c = cols[(i + seed) % len(cols)]
        on = 0.55 + 0.45 * math.sin(t * 4 + i * 1.7 + seed)
        circle(ctx, x, y + 4, r * 2.4, c, 0.18 * on)
        circle(ctx, x, y + 4, r, c, 0.6 + 0.4 * on)

def xmas_tree(ctx, x, yb, s, t):
    src(ctx, '#6b4423'); ctx.rectangle(x - 8 * s, yb - 20 * s, 16 * s, 20 * s); ctx.fill()
    for i, (w, y) in enumerate([(70, 20), (56, 55), (40, 88)]):
        ctx.move_to(x - w * s, yb - y * s); ctx.line_to(x, yb - (y + 55) * s); ctx.line_to(x + w * s, yb - y * s); ctx.close_path()
        src(ctx, ['#1f6b3a', '#237a43', '#2a8a4c'][i]); ctx.fill()
    rnd = random.Random(5)
    cols = ['#ff5a5a', '#ffd45a', '#5ad1ff', '#ffffff', '#ff9df2']
    for i in range(22):
        yy = rnd.uniform(25, 135); ww = (1 - (yy - 20) / 125) * 60
        xx = rnd.uniform(-ww, ww)
        on = 0.5 + 0.5 * math.sin(t * 3 + i * 2.1)
        circle(ctx, x + xx * s, yb - yy * s, 6 * s, cols[i % 5], 0.15 * on)
        circle(ctx, x + xx * s, yb - yy * s, 3 * s, cols[i % 5], 0.6 + 0.4 * on)
    star(ctx, x, yb - 145 * s, 12 * s, '#ffd45a')

def star(ctx, x, y, r, col):
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5; rr_ = r if i % 2 == 0 else r * 0.45
        (ctx.move_to if i == 0 else ctx.line_to)(x + rr_ * math.cos(a), y + rr_ * math.sin(a))
    ctx.close_path(); src(ctx, col); ctx.fill()

# ----------------------------------------------------------------- people
PEOPLE = {
    'marco': dict(skin='#f1c7a1', hair='#3b2618', style='short', top='#2f5d8a', pants='#2c2f3a', scarf='#d7261e', hat='#d7261e'),
    'giulia': dict(skin='#e9b892', hair='#8a3b1e', style='long', top='#2e7d5b', pants='#3a2f2a', scarf='#f2c14e', hat=None),
    'luca': dict(skin='#c98d63', hair='#1d1512', style='curly', top='#e0a33a', pants='#2a3550', scarf=None, hat=None, glasses=True),
    'sara': dict(skin='#f6d2b5', hair='#e3b04b', style='bun', top='#c0392b', pants='#2c2f3a', scarf='#ffffff', hat=None),
}

def limb(ctx, x0, y0, ang, l1, ang2, l2, col, w):
    x1, y1 = x0 + l1 * math.sin(ang), y0 + l1 * math.cos(ang)
    x2, y2 = x1 + l2 * math.sin(ang2), y1 + l2 * math.cos(ang2)
    ctx.set_line_width(w); src(ctx, col); ctx.move_to(x0, y0); ctx.line_to(x1, y1); ctx.line_to(x2, y2); ctx.stroke()
    return x2, y2

def head(ctx, x, y, P, s, face=1, talk=0.0, look=0.0):
    r = 23 * s
    st = P['style']
    if st == 'long':
        src(ctx, P['hair']); rr(ctx, x - r * 1.08, y - r * 0.7, r * 2.16, r * 1.55, r * 0.8); ctx.fill()
        rr(ctx, x - r * 1.18, y - r * 0.2, r * 0.6, r * 1.85, r * 0.3); ctx.fill()
        rr(ctx, x + r * 0.58, y - r * 0.2, r * 0.6, r * 1.85, r * 0.3); ctx.fill()
    circle(ctx, x, y, r, P['skin'])
    # hair
    src(ctx, P['hair'])
    if st == 'short':
        ctx.arc(x, y - 2 * s, r * 1.02, math.pi * 1.05, math.pi * 1.95); ctx.close_path(); ctx.fill()
    elif st == 'long':
        ctx.arc(x, y - 1 * s, r * 1.06, math.pi * 1.0, math.pi * 2.0); ctx.close_path(); ctx.fill()
    elif st == 'curly':
        for i in range(9):
            a = math.pi + i * math.pi / 8
            circle(ctx, x + r * 0.95 * math.cos(a), y - 3 * s + r * 0.85 * math.sin(a), 8 * s, P['hair'])
    elif st == 'bun':
        ctx.arc(x, y - 1 * s, r * 1.03, math.pi * 1.02, math.pi * 1.98); ctx.close_path(); ctx.fill()
        circle(ctx, x + 2 * s, y - r * 1.15, 10 * s, P['hair'])
    if P.get('hat'):
        src(ctx, P['hat']); ctx.arc(x, y - 4 * s, r * 1.08, math.pi, 2 * math.pi); ctx.close_path(); ctx.fill()
        circle(ctx, x, y - r * 1.15, 6 * s, '#ffffff')
        src(ctx, '#ffffff'); rr(ctx, x - r * 1.1, y - 8 * s, r * 2.2, 7 * s, 3 * s); ctx.fill()
    # face
    ex = 7 * s * face + look * 4 * s
    for dx in (-1, 1):  # ears
        circle(ctx, x + dx * r * 0.98, y + 3 * s, 5 * s, P['skin'])
    for dx in (-8, 8):
        ctx.save(); ctx.translate(x + ex + dx * s * 0.9, y + 1 * s); ctx.scale(1, 1.25)
        ctx.arc(0, 0, 4.2 * s, 0, 2 * math.pi); src(ctx, '#ffffff'); ctx.fill(); ctx.restore()
        circle(ctx, x + ex + dx * s * 0.9 + look * 1.2 * s + face * 0.6 * s, y + 1.6 * s, 2.7 * s, '#3a2516')
        circle(ctx, x + ex + dx * s * 0.9 + look * 1.2 * s + face * 0.6 * s + 0.9 * s, y + 0.6 * s, 0.9 * s, '#ffffff')
        ctx.set_line_width(1.8 * s); src(ctx, P['hair'] if P['hair'] != '#e3b04b' else '#b8862f')
        ctx.move_to(x + ex + dx * s * 0.9 - 4 * s, y - 7 * s); ctx.curve_to(x + ex + dx * s * 0.9 - 1 * s, y - 9.5 * s, x + ex + dx * s * 0.9 + 2 * s, y - 9.5 * s, x + ex + dx * s * 0.9 + 4.5 * s, y - 7.5 * s); ctx.stroke()
    ctx.set_line_width(1.6 * s); src(ctx, '#000000', 0.18)
    ctx.move_to(x + ex + face * 1 * s, y + 3 * s); ctx.curve_to(x + ex + face * 4 * s, y + 7 * s, x + ex + face * 2 * s, y + 8 * s, x + ex - face * 0.5 * s, y + 8 * s); ctx.stroke()
    if P.get('glasses'):
        ctx.set_line_width(1.8 * s); src(ctx, '#2b1d16')
        for dx in (-8, 8):
            ctx.arc(x + ex + dx * s * 0.9, y + 1 * s, 6.5 * s, 0, 2 * math.pi); ctx.stroke()
        ctx.move_to(x + ex - 1.6 * s, y + 1 * s); ctx.line_to(x + ex + 1.6 * s, y + 1 * s); ctx.stroke()
    circle(ctx, x + ex - 12 * s, y + 9 * s, 3.6 * s, '#f28b82', 0.4)
    circle(ctx, x + ex + 12 * s, y + 9 * s, 3.6 * s, '#f28b82', 0.4)
    ctx.set_line_width(2.2 * s); src(ctx, '#8a3b2e')
    if talk > 0:
        o = 2 + 4 * abs(math.sin(talk * 12))
        src(ctx, '#7a2e2e'); ctx.save(); ctx.translate(x + ex, y + 13 * s); ctx.scale(1, o / 6); ctx.arc(0, 0, 5 * s, 0, 2 * math.pi); ctx.restore(); ctx.fill()
    else:
        ctx.arc(x + ex, y + 8 * s, 6.5 * s, 0.18 * math.pi, 0.82 * math.pi); ctx.stroke()

def person(ctx, name, x, yb, s=1.0, pose='stand', phase=0.0, face=1, phone=False, talk=0.0, arm_up=0.0, look=0.0, wave=0.0):
    P = PEOPLE[name]
    hip = yb - 70 * s; sh = yb - 132 * s
    if pose == 'walk':
        a = 0.45 * math.sin(phase)
        bob = abs(math.cos(phase)) * 3 * s
    else:
        a = 0.0; bob = 0
    hip -= bob; sh -= bob
    # back leg & arm
    if pose == 'sit':
        limb(ctx, x - 6 * s, hip + 18 * s, -math.pi / 2 * face * 1.0 + 0.0, 0, 0, 0, P['pants'], 15 * s)
        ctx.set_line_width(15 * s); src(ctx, P['pants'])
        ctx.move_to(x - 4 * s, hip + 16 * s); ctx.line_to(x + 34 * s * face, hip + 16 * s); ctx.line_to(x + 34 * s * face, yb - 4 * s); ctx.stroke()
        circle(ctx, x + 40 * s * face, yb - 4 * s, 8 * s, '#2b2b2b')
    else:
        limb(ctx, x - 4 * s, hip, -a, 36 * s, -a * 0.6, 34 * s, P['pants'], 15 * s)
        src(ctx, '#2b2b2b'); rr(ctx, x - 4 * s + 70 * s * math.sin(-a) * 0.95 - 6 * s, yb - 8 * s - bob * 0, 20 * s, 9 * s, 4 * s); ctx.fill()
    limb(ctx, x - 14 * s * face, sh + 6 * s, a * 0.8, 30 * s, a * 0.8 + 0.3, 28 * s, P['top'], 12 * s)
    # torso
    src(ctx, P['top']); rr(ctx, x - 20 * s, sh - 4 * s, 40 * s, 76 * s, 14 * s); ctx.fill()
    if pose != 'sit':
        limb(ctx, x + 4 * s, hip, a, 36 * s, a * 0.6, 34 * s, P['pants'], 15 * s)
        src(ctx, '#2b2b2b'); rr(ctx, x + 4 * s + 70 * s * math.sin(a) * 0.95 - 6 * s, yb - 8 * s, 20 * s, 9 * s, 4 * s); ctx.fill()
    if P.get('scarf'):
        src(ctx, P['scarf']); rr(ctx, x - 18 * s, sh - 8 * s, 36 * s, 12 * s, 6 * s); ctx.fill()
        rr(ctx, x + 4 * s * face, sh, 9 * s, 26 * s, 4 * s); ctx.fill()
    # front arm
    if phone:
        hx, hy = x + 22 * s * face, sh + 20 * s
        ctx.set_line_width(12 * s); src(ctx, P['top']); ctx.move_to(x + 10 * s * face, sh + 6 * s); ctx.line_to(x + 18 * s * face, sh + 38 * s); ctx.line_to(hx, hy); ctx.stroke()
        src(ctx, '#1d1d24'); rr(ctx, hx - 7 * s, hy - 14 * s, 14 * s, 24 * s, 3 * s); ctx.fill()
        src(ctx, '#7fd3ff', 0.9); rr(ctx, hx - 5 * s, hy - 12 * s, 10 * s, 19 * s, 2 * s); ctx.fill()
        circle(ctx, hx, hy + 4 * s, 5 * s, P['skin'])
    elif wave > 0:
        ang = math.pi * 0.95 + 0.35 * math.sin(wave * 10)
        ex_, ey_ = limb(ctx, x + 14 * s * face, sh + 6 * s, ang, 30 * s, ang + 0.2, 26 * s, P['top'], 12 * s)
        circle(ctx, ex_, ey_, 6 * s, P['skin'])
    else:
        ang = -a * 0.8 - arm_up * 2.4 * face
        ex_, ey_ = limb(ctx, x + 14 * s * face, sh + 6 * s, ang, 30 * s, ang - 0.3 * face - arm_up * 0.6 * face, 28 * s, P['top'], 12 * s)
        circle(ctx, ex_, ey_, 6 * s, P['skin'])
    head(ctx, x, sh - 30 * s, P, s, face, talk, look)

def bike(ctx, x, yb, s, t, name='sara', pedal=0.0):
    P = PEOPLE[name]
    wr = 27 * s
    for wx in (x - 42 * s, x + 42 * s):
        ctx.set_line_width(4 * s); src(ctx, '#222'); ctx.arc(wx, yb - wr, wr, 0, 2 * math.pi); ctx.stroke()
        ctx.set_line_width(1.2 * s); src(ctx, '#888')
        for k in range(6):
            a = pedal * 1.6 + k * math.pi / 3
            ctx.move_to(wx, yb - wr); ctx.line_to(wx + wr * math.cos(a), yb - wr + wr * math.sin(a)); ctx.stroke()
    cx, cy = x, yb - wr
    ctx.set_line_width(5 * s); src(ctx, '#2a9d8f')
    ctx.move_to(x - 42 * s, yb - wr); ctx.line_to(cx, cy); ctx.line_to(x + 30 * s, yb - wr - 40 * s); ctx.line_to(x + 42 * s, yb - wr); ctx.stroke()
    ctx.move_to(x - 42 * s, yb - wr); ctx.line_to(x - 14 * s, yb - wr - 40 * s); ctx.line_to(cx, cy); ctx.stroke()
    ctx.move_to(x - 14 * s, yb - wr - 40 * s); ctx.line_to(x + 30 * s, yb - wr - 40 * s); ctx.stroke()
    src(ctx, '#222'); rr(ctx, x - 26 * s, yb - wr - 48 * s, 22 * s, 7 * s, 3 * s); ctx.fill()
    ctx.set_line_width(4 * s); ctx.move_to(x + 30 * s, yb - wr - 40 * s); ctx.line_to(x + 26 * s, yb - wr - 58 * s); ctx.line_to(x + 40 * s, yb - wr - 60 * s); ctx.stroke()
    # basket with a baguette-like bread (generic)
    src(ctx, '#b07a3c'); rr(ctx, x + 36 * s, yb - wr - 58 * s, 26 * s, 16 * s, 4 * s); ctx.fill()
    # rider
    hip = (x - 14 * s, yb - wr - 50 * s)
    for k, ph in enumerate((pedal, pedal + math.pi)):
        px, py = cx + 13 * s * math.cos(ph), cy + 13 * s * math.sin(ph)
        mx = (hip[0] + px) / 2 + 16 * s; my = (hip[1] + py) / 2 - 6 * s
        ctx.set_line_width(13 * s); src(ctx, P['pants'] if k else '#3a3d4a')
        ctx.move_to(*hip); ctx.line_to(mx, my); ctx.line_to(px, py); ctx.stroke()
    sx, sy = x - 4 * s, yb - wr - 108 * s
    src(ctx, P['top']); ctx.save(); ctx.translate(x - 8 * s, yb - wr - 80 * s); ctx.rotate(0.25); rr(ctx, -18 * s, -36 * s, 36 * s, 70 * s, 14 * s); ctx.restore(); ctx.fill()
    if P.get('scarf'):
        src(ctx, P['scarf']); rr(ctx, sx - 12 * s, sy + 4 * s, 34 * s, 11 * s, 5 * s); ctx.fill()
    ctx.set_line_width(11 * s); src(ctx, P['top']); ctx.move_to(sx + 6 * s, sy + 14 * s); ctx.line_to(x + 22 * s, yb - wr - 70 * s); ctx.line_to(x + 30 * s, yb - wr - 58 * s); ctx.stroke()
    head(ctx, sx + 10 * s, sy - 18 * s, P, s, 1)

def scooter(ctx, x, yb, s, t, beam=True):
    wr = 18 * s
    if beam:
        g = cairo.LinearGradient(x + 60 * s, 0, x + 380 * s, 0)
        g.add_color_stop_rgba(0, 1, 0.95, 0.75, 0.45); g.add_color_stop_rgba(1, 1, 0.95, 0.75, 0)
        ctx.move_to(x + 58 * s, yb - 58 * s); ctx.line_to(x + 380 * s, yb - 110 * s); ctx.line_to(x + 380 * s, yb + 10 * s); ctx.close_path(); ctx.set_source(g); ctx.fill()
    for wx in (x - 38 * s, x + 44 * s):
        circle(ctx, wx, yb - wr, wr, '#1b1b1f'); circle(ctx, wx, yb - wr, wr * 0.45, '#9aa0a6')
    src(ctx, '#e8e1d6'); ctx.move_to(x - 56 * s, yb - 22 * s); ctx.curve_to(x - 56 * s, yb - 56 * s, x - 10 * s, yb - 54 * s, x + 4 * s, yb - 36 * s); ctx.line_to(x + 40 * s, yb - 34 * s); ctx.line_to(x + 52 * s, yb - 74 * s); ctx.line_to(x + 60 * s, yb - 72 * s); ctx.line_to(x + 56 * s, yb - 22 * s); ctx.close_path(); ctx.fill()
    circle(ctx, x + 60 * s, yb - 62 * s, 5 * s, '#fff3b0')
    # rider (generic delivery jacket, no brand)
    P = dict(skin='#d8a47f', hair='#2b1d16', style='short', top='#f28c28', pants='#2c2f3a', scarf=None, hat=None)
    ctx.set_line_width(13 * s); src(ctx, P['pants']); ctx.move_to(x - 12 * s, yb - 70 * s); ctx.line_to(x + 14 * s, yb - 58 * s); ctx.line_to(x + 18 * s, yb - 34 * s); ctx.stroke()
    src(ctx, P['top']); rr(ctx, x - 26 * s, yb - 128 * s, 34 * s, 64 * s, 12 * s); ctx.fill()
    ctx.set_line_width(10 * s); ctx.move_to(x - 4 * s, yb - 116 * s); ctx.line_to(x + 30 * s, yb - 96 * s); ctx.line_to(x + 50 * s, yb - 78 * s); ctx.stroke()
    # delivery box
    src(ctx, '#f28c28'); rr(ctx, x - 78 * s, yb - 152 * s, 52 * s, 52 * s, 6 * s); ctx.fill()
    src(ctx, '#ffffff'); text(ctx, 'PIZZA', x - 52 * s, yb - 120 * s, 12 * s, '#ffffff', align='center')
    # helmet head
    hx, hy = x - 6 * s, yb - 150 * s
    circle(ctx, hx, hy, 21 * s, P['skin'])
    src(ctx, '#2b2b33'); ctx.arc(hx, hy - 2 * s, 23 * s, math.pi * 0.95, math.pi * 2.05); ctx.close_path(); ctx.fill()
    circle(ctx, hx + 8 * s, hy + 2 * s, 2.4 * s, '#2b1d16'); circle(ctx, hx + 16 * s, hy + 2 * s, 2.4 * s, '#2b1d16')

# ----------------------------------------------------------------- phone & UI
def phone_frame(ctx, x, y, w, h):
    src(ctx, '#000000', 0.25); rr(ctx, x + 8, y + 12, w, h, 38); ctx.fill()
    src(ctx, '#15151a'); rr(ctx, x, y, w, h, 38); ctx.fill()
    src(ctx, '#2a2a33'); rr(ctx, x + 3, y + 3, w - 6, h - 6, 35); ctx.fill()
    sx, sy, sw, sh = x + 12, y + 14, w - 24, h - 28
    return sx, sy, sw, sh

DEFER = None  # when a list, captions and fades are queued and drawn after the camera

def caption(ctx, s, t, T, sub=None):
    if DEFER is not None:
        DEFER.append(lambda c: _caption(c, s, t, T, sub)); return
    _caption(ctx, s, t, T, sub)

def _caption(ctx, s, t, T, sub=None):
    a = ease((t - 0.35) / 0.45) * (1 - ease((t - (T - 0.6)) / 0.4))
    if a <= 0: return
    size = 30
    w = text_w(ctx, s, size) + 56
    x = (W - w) / 2; y = H - 96 + (1 - a) * 20
    src(ctx, '#15121a', 0.72 * a); rr(ctx, x, y, w, 58 if not sub else 86, 18); ctx.fill()
    text(ctx, s, W / 2, y + 39, size, '#ffffff', align='center', a=a)
    if sub: text(ctx, sub, W / 2, y + 70, 20, '#ffd27a', 'normal', 'center', a)

def fade(ctx, t, T, fin=0.35, fout=0.35):
    if DEFER is not None:
        DEFER.append(lambda c: _fade(c, t, T, fin, fout)); return
    _fade(ctx, t, T, fin, fout)

def _fade(ctx, t, T, fin=0.35, fout=0.35):
    a = max(1 - t / fin if fin else 0, 1 - (T - t) / fout if fout else 0)
    if a > 0:
        src(ctx, '#000000', clamp(a)); ctx.paint()

def ping(ctx, x, y, t0, t):
    d = t - t0
    if d < 0 or d > 1.6: return
    for k in range(3):
        dd = d - k * 0.18
        if 0 < dd < 0.9:
            ctx.set_line_width(3); src(ctx, '#ffd27a', 1 - dd / 0.9)
            ctx.arc(x, y, 12 + dd * 50, -0.9, 0.9); ctx.stroke()
            ctx.arc(x, y, 12 + dd * 50, math.pi - 0.9, math.pi + 0.9); ctx.stroke()
    a = ease(d / 0.25) * (1 - ease((d - 1.3) / 0.3))
    src(ctx, '#ffffff', a); rr(ctx, x - 22, y - 70, 44, 40, 12); ctx.fill()
    ctx.move_to(x - 6, y - 31); ctx.line_to(x, y - 22); ctx.line_to(x + 6, y - 31); ctx.close_path(); ctx.fill()
    # bell icon
    src(ctx, '#d7261e', a); ctx.move_to(x - 9, y - 38); ctx.curve_to(x - 9, y - 62, x + 9, y - 62, x + 9, y - 38); ctx.close_path(); ctx.fill()
    circle(ctx, x, y - 36, 3, '#d7261e', a)

def pizza_icon(ctx, x, y, r, tops):
    circle(ctx, x, y, r, '#e2a95b'); circle(ctx, x, y, r * 0.8, tops[0])
    rnd = random.Random(int(x + y))
    if tops[0] != '#fbe9b7':
        for i in range(5): circle(ctx, x + rnd.uniform(-.5, .5) * r, y + rnd.uniform(-.5, .5) * r, r * 0.14, '#fff3d6')
    for i in range(7):
        a = i * 2.4; rr_ = r * 0.55 * math.sqrt((i + .5) / 7)
        circle(ctx, x + rr_ * math.cos(a), y + rr_ * math.sin(a), r * 0.1, tops[1 + i % (len(tops) - 1)] if len(tops) > 1 else '#2f8f46')
