from draw import *

APP_RED = '#d7261e'

def bg_cache(fn):
    return fn

def paint(ctx, fn, dx=0, dy=0, sc=1.0):
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(sc, sc); ctx.translate(-W / 2 + dx, -H / 2 + dy)
    fn(ctx); ctx.restore()

# =========================================================== 1. TITLE
def s_title():
    T = 5.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#1b2350'), (0.55, '#6b3f73'), (0.85, '#f08a5d'), (1, '#f6b26b')])
        hill(c, 600, 18, 0.006, 1, '#3a2c4f')
        dome(c, 640, 600, 1.3, dark=True); tower(c, 860, 600, 0.9, dark=True)
        skyline(c, 640, dark=True)
        src(c, '#1f1a30'); c.rectangle(0, 640, W, 80); c.fill()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B, sc=1.0 + 0.04 * t / T)
        stars(ctx, t, 60, 4, 0, 300)
        a = ease((t - 0.5) / 0.8)
        y = 250 + (1 - a) * 30
        text(ctx, 'Stasera?', W / 2, y, 92, '#ffffff', align='center', a=a)
        a2 = ease((t - 1.1) / 0.8)
        text(ctx, 'Cosa mangiamo?', W / 2, y + 96 + (1 - a2) * 30, 80, '#ffd27a', align='center', a=a2)
        a3 = ease((t - 2.0) / 0.8)
        text(ctx, 'Una serata tra amici, raccontata in un minuto', W / 2, y + 160, 28, '#ffffff', 'normal', 'center', a3 * 0.9)
        fade(ctx, t, T, 0.6, 0.4)
    return T, f

# =========================================================== 2. PIAZZA (Marco a passeggio)
def facade(c, x, w, h, col, yb, shutters=True):
    src(c, col); c.rectangle(x, yb - h, w, h); c.fill()
    src(c, '#a9502f'); c.rectangle(x - 6, yb - h - 12, w + 12, 14); c.fill()
    for r in range(int((h - 90) / 70)):
        for k in range(int(w / 70)):
            wx, wy = x + 20 + k * 70, yb - h + 30 + r * 70
            src(c, '#ffd27a'); rr(c, wx, wy, 26, 40, 12); c.fill()
            if shutters:
                src(c, '#3f6b46'); c.rectangle(wx - 12, wy, 10, 40); c.fill(); c.rectangle(wx + 28, wy, 10, 40); c.fill()
    # ground floor arches
    for k in range(int(w / 90)):
        ax = x + 18 + k * 90
        src(c, '#4a3a2e'); c.move_to(ax, yb); c.line_to(ax, yb - 60); c.arc(ax + 30, yb - 60, 30, math.pi, 2 * math.pi); c.line_to(ax + 60, yb); c.close_path(); c.fill()
        src(c, '#ffcf7a', 0.85); c.move_to(ax + 6, yb); c.line_to(ax + 6, yb - 58); c.arc(ax + 30, yb - 58, 24, math.pi, 2 * math.pi); c.line_to(ax + 54, yb); c.close_path(); c.fill()

def s_piazza():
    T = 7.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#243066'), (0.6, '#7a4a7a'), (1, '#f0915f')])
        dome(c, 640, 470, 1.25)
        tower(c, 1010, 470, 0.85)
        facade(c, -20, 330, 330, '#e3b77d', 560)
        facade(c, 330, 250, 250, '#e9cf9c', 560)
        facade(c, 700, 260, 290, '#d98f5f', 560)
        facade(c, 980, 330, 340, '#e7c493', 560)
        src(c, '#b9a48a'); c.rectangle(0, 560, W, 160); c.fill()
        src(c, '#a8937a')
        for i in range(0, W, 48):
            c.set_line_width(1.5); c.move_to(i, 560); c.line_to(i - 120, 720); c.stroke()
        for j in range(580, 720, 28):
            c.move_to(0, j); c.line_to(W, j); c.stroke()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B, dx=-12 * t / T)
        string_lights(ctx, -20, 230, 660, 250, 60, 22, t, 1)
        string_lights(ctx, 620, 250, 1300, 220, 60, 22, t, 3)
        xmas_tree(ctx, 980, 600, 1.2, t)
        walk_end = 4.0
        u = clamp(t / walk_end)
        x = 140 + 420 * u
        walking = t < walk_end
        person(ctx, 'marco', x, 640, 1.25, 'walk' if walking else 'stand', phase=t * 7, phone=t > walk_end + 0.5, face=1)
        ping(ctx, x + 40, 420, walk_end + 0.1, t)
        caption(ctx, 'Marco passeggia in centro', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 3. OFFICE (Giulia lavora)
def s_office():
    T = 6.0
    def bg(c):
        src(c, '#d9dfe6'); c.rectangle(-W, -H, 3 * W, 3 * H); c.fill()
        # window with city at dusk
        vgrad(c, 120, 90, 560, 330, [(0, '#2b3a6e'), (1, '#f0915f')])
        c.save(); c.rectangle(120, 90, 560, 330); c.clip()
        c.translate(-200, -170); dome(c, 600, 590, 0.9); tower(c, 780, 590, 0.6); skyline(c, 600)
        c.restore()
        src(c, '#ffffff'); c.set_line_width(12); c.rectangle(120, 90, 560, 330); c.stroke()
        c.set_line_width(6); c.move_to(400, 90); c.line_to(400, 420); c.stroke()
        # shelves & plant
        src(c, '#b98a5a'); c.rectangle(820, 170, 300, 14); c.fill(); c.rectangle(820, 270, 300, 14); c.fill()
        for i, col in enumerate(['#d7261e', '#2e7d5b', '#f2c14e', '#2f5d8a', '#8e44ad']):
            src(c, col); c.rectangle(840 + i * 30, 120, 24, 50); c.fill()
        src(c, '#c0703f'); rr(c, 1040, 220, 50, 50, 8); c.fill()
        circle(c, 1065, 200, 30, '#3f8f4f'); circle(c, 1045, 215, 18, '#4fa75e'); circle(c, 1085, 212, 18, '#4fa75e')
        # floor & desk
        src(c, '#9aa3ad'); c.rectangle(0, 560, W, 160); c.fill()
        src(c, '#8a6440'); rr(c, 380, 470, 620, 26, 6); c.fill()
        c.rectangle(410, 496, 20, 150); c.fill(); c.rectangle(950, 496, 20, 150); c.fill()
        # monitor
        src(c, '#24252b'); rr(c, 600, 300, 250, 160, 10); c.fill()
        src(c, '#fdfdfd'); rr(c, 612, 312, 226, 136, 6); c.fill()
        for i in range(6):
            src(c, ['#2f5d8a', '#c9d3df'][i % 2]); c.rectangle(628, 330 + i * 18, 120 + (i * 37) % 70, 8); c.fill()
        src(c, '#24252b'); c.rectangle(712, 460, 26, 12); c.fill()
        # mug
        src(c, '#ffffff'); rr(c, 880, 430, 34, 40, 6); c.fill()
        c.set_line_width(5); c.arc(916, 450, 9, -1.4, 1.4); c.stroke()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B)
        # chair
        src(ctx, '#2b2d33'); rr(ctx, 470, 470, 70, 18, 6); ctx.fill(); ctx.rectangle(500, 488, 10, 100); ctx.fill()
        person(ctx, 'giulia', 520, 600, 1.2, 'sit', face=1, arm_up=0.15 + 0.05 * math.sin(t * 18) * (t < 3), look=1 if t < 3.2 else -1)
        # phone on desk vibrating
        vib = 2 * math.sin(t * 60) if 3.0 < t < 4.4 else 0
        src(ctx, '#15151a'); rr(ctx, 900 + vib, 452, 42, 18, 4); ctx.fill()
        src(ctx, '#7fd3ff', 1.0 if t > 3 else 0.2); rr(ctx, 903 + vib, 455, 36, 12, 3); ctx.fill()
        ping(ctx, 920, 440, 3.0, t)
        caption(ctx, 'Giulia è ancora in ufficio', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 4. STUDY (Luca studia)
def s_study():
    T = 6.0
    def bg(c):
        src(c, '#3b2f45'); c.rectangle(-W, -H, 3 * W, 3 * H); c.fill()
        # window night with hills
        vgrad(c, 760, 80, 380, 260, [(0, '#141a3a'), (1, '#3a3a6a')])
        c.save(); c.rectangle(760, 80, 380, 260); c.clip(); stars(c, 0, 30, 9, 80, 260)
        hill(c, 320, 20, 0.02, 2, '#1f2a3a'); cypress(c, 900, 320, 90, '#101820'); cypress(c, 940, 320, 70, '#101820'); c.restore()
        src(c, '#e6d5b8'); c.set_line_width(10); c.rectangle(760, 80, 380, 260); c.stroke()
        # bookshelf
        src(c, '#6b4a33'); c.rectangle(80, 80, 360, 420); c.fill()
        rnd = random.Random(2)
        for r in range(4):
            src(c, '#4d3423'); c.rectangle(80, 170 + r * 100, 360, 10); c.fill()
            x = 96
            while x < 420:
                w = rnd.randint(14, 26); h = rnd.randint(55, 80)
                src(c, rnd.choice(['#d7261e', '#2e7d5b', '#f2c14e', '#2f5d8a', '#e9e2d4', '#8e44ad'])); c.rectangle(x, 170 + r * 100 - h, w, h); c.fill()
                x += w + 3
        src(c, '#5a4636'); c.rectangle(0, 560, W, 160); c.fill()
        src(c, '#9b6b43'); rr(c, 420, 470, 560, 24, 6); c.fill()
        c.rectangle(450, 494, 18, 150); c.fill(); c.rectangle(930, 494, 18, 150); c.fill()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B)
        # lamp glow
        g = cairo.RadialGradient(820, 470, 10, 820, 470, 300)
        g.add_color_stop_rgba(0, 1, 0.85, 0.5, 0.35); g.add_color_stop_rgba(1, 1, 0.85, 0.5, 0)
        ctx.set_source(g); ctx.paint()
        src(ctx, '#2b2b2b'); ctx.set_line_width(6); ctx.move_to(860, 470); ctx.line_to(850, 380); ctx.line_to(810, 360); ctx.stroke()
        src(ctx, '#f2c14e'); ctx.move_to(790, 350); ctx.line_to(830, 345); ctx.line_to(840, 385); ctx.line_to(780, 392); ctx.close_path(); ctx.fill()
        # books on desk
        for i, col in enumerate(['#2f5d8a', '#d7261e', '#2e7d5b']):
            src(ctx, col); rr(ctx, 520, 450 - i * 14, 120, 14, 3); ctx.fill()
        src(ctx, '#ffffff'); ctx.move_to(660, 468); ctx.line_to(720, 460); ctx.line_to(780, 468); ctx.line_to(780, 472); ctx.line_to(660, 472); ctx.close_path(); ctx.fill()
        src(ctx, '#2b2d33'); rr(ctx, 600, 480, 70, 18, 6); ctx.fill(); ctx.rectangle(630, 498, 10, 90); ctx.fill()
        nod = 0.6 * math.sin(t * 2) if t < 3 else 0
        person(ctx, 'luca', 640, 600, 1.2, 'sit', face=1, arm_up=0.2, look=nod)
        vib = 2 * math.sin(t * 60) if 3.0 < t < 4.4 else 0
        src(ctx, '#15151a'); rr(ctx, 880 + vib, 452, 42, 18, 4); ctx.fill()
        src(ctx, '#7fd3ff', 1.0 if t > 3 else 0.2); rr(ctx, 883 + vib, 455, 36, 12, 3); ctx.fill()
        ping(ctx, 900, 440, 3.0, t)
        caption(ctx, 'Luca studia per un esame', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 5. BIKE (Sara in campagna)
def s_bike():
    T = 7.0
    def far(c):
        vgrad(c, 0, 0, W, H, [(0, '#3b4a8a'), (0.5, '#c7728a'), (0.78, '#f5a25d'), (1, '#f7c58a')])
        circle(c, 980, 360, 46, '#ffd9a0', 0.9)
    F = bg_cache(far)
    def f(ctx, t):
        paint(ctx, F)
        off1 = t * 12; off2 = t * 30; off3 = t * 70
        hill(ctx, 420, 40, 0.004, 0.5, '#8a8fb0', off=off1)
        for k in range(8):
            x = (k * 190 - off1) % (W + 200) - 100
            farmhouse_small(ctx, x, hill_y(x, 420, 40, 0.004, 0.5, off1) + 6, 0.6, lit=True) if k % 3 == 0 else None
        hill(ctx, 470, 36, 0.006, 2.2, '#6f8a5a', off=off2)
        # vineyard rows on mid hill
        ctx.set_line_width(2)
        for k in range(30):
            x = (k * 46 - off2) % (W + 100) - 50
            y0 = hill_y(x, 470, 36, 0.006, 2.2, off2) + 12
            src(ctx, '#5b4a35', 0.7); ctx.move_to(x, y0); ctx.line_to(x - 30, y0 + 60); ctx.stroke()
        for k in range(14):
            x = (k * 110 - off2) % (W + 220) - 110
            cypress(ctx, x, hill_y(x, 470, 36, 0.006, 2.2, off2) + 8, 70 + (k * 13) % 30, '#25432f')
        hill(ctx, 560, 22, 0.008, 4, '#8a9a5a', off=off3)
        # road
        src(ctx, '#c9b08a'); ctx.rectangle(0, 600, W, 50); ctx.fill()
        src(ctx, '#7a9050'); ctx.rectangle(0, 650, W, 70); ctx.fill()
        for k in range(16):
            x = (k * 140 - off3 * 1.4) % (W + 280) - 140
            cypress(ctx, x, 612, 150, '#1f3b2a')
        stop = 5.0
        speed = 1 - ease((t - stop + 1.0) / 1.0)
        bx = 300 + 300 * ease(t / 5.5)
        pedal = t * 6 * (1 if t < stop else 0) + (stop * 6 if t >= stop else 0)
        bike(ctx, bx, 632, 1.1, t, 'sara', pedal)
        ping(ctx, bx + 10, 470, stop - 0.2, t)
        caption(ctx, 'Sara pedala tra le colline', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 6. CHAT
MSGS = [
    ('sara', 'Sara', 'Stasera pizza da me? Ho acceso il camino!', 0.8),
    ('marco', 'Marco', 'Ci sto!', 2.0),
    ('giulia', 'Giulia', 'Esco alle 19, arrivo!', 2.9),
    ('luca', 'Luca', 'Pausa studio meritata, vengo!', 3.8),
]
NAMECOL = {'sara': '#c0392b', 'marco': '#2f5d8a', 'giulia': '#2e7d5b', 'luca': '#b9770e'}

def chat_screen(ctx, sx, sy, sw, sh, t, show_link=6.2):
    src(ctx, '#efe7de'); rr(ctx, sx, sy, sw, sh, 26); ctx.fill()
    ctx.save(); rr(ctx, sx, sy, sw, sh, 26); ctx.clip()
    src(ctx, '#1f6f5c'); ctx.rectangle(sx, sy, sw, 86); ctx.fill()
    circle(ctx, sx + 46, sy + 52, 22, '#f2c14e')
    pizza_icon(ctx, sx + 46, sy + 52, 16, ['#d8452b', '#2f8f46'])
    text(ctx, 'Amici di sempre', sx + 80, sy + 50, 22, '#ffffff')
    text(ctx, 'Sara, Marco, Giulia, Luca', sx + 80, sy + 74, 14, '#d4efe8', 'normal')
    y = sy + 110
    for who, nm, msg, t0 in MSGS:
        d = t - t0
        if d < 0: break
        a = back(d / 0.35)
        mine = who == 'sara'
        lines = wrap(ctx, msg, 19, sw - 140)
        bh = 34 + 26 * len(lines)
        bw = max(text_w(ctx, l, 19, 'normal') for l in lines) + 36
        bw = max(bw, text_w(ctx, nm, 15) + 36)
        bx = sx + sw - bw - 18 if mine else sx + 18
        ctx.save(); ctx.translate(bx + (bw if mine else 0), y + bh / 2); ctx.scale(max(a, 1e-3), max(a, 1e-3)); ctx.translate(-(bx + (bw if mine else 0)), -(y + bh / 2))
        src(ctx, '#d9fdd3' if mine else '#ffffff'); rr(ctx, bx, y, bw, bh, 16); ctx.fill()
        text(ctx, nm, bx + 16, y + 22, 15, NAMECOL[who])
        for i, l in enumerate(lines): text(ctx, l, bx + 16, y + 48 + i * 26, 19, '#1d1716', 'normal')
        ctx.restore()
        y += bh + 12
    d = t - show_link
    if d > 0:
        a = back(d / 0.4)
        bw, bh = sw - 60, 150; bx = sx + sw - bw - 18
        ctx.save(); ctx.translate(bx + bw, y + bh / 2); ctx.scale(max(a, 1e-3), max(a, 1e-3)); ctx.translate(-(bx + bw), -(y + bh / 2))
        src(ctx, '#d9fdd3'); rr(ctx, bx, y, bw, bh, 16); ctx.fill()
        src(ctx, APP_RED); rr(ctx, bx + 10, y + 10, bw - 20, 74, 12); ctx.fill()
        pizza_icon(ctx, bx + 46, y + 47, 22, ['#d8452b', '#2f8f46'])
        text(ctx, 'Stasera Pizza?', bx + 80, y + 42, 20, '#ffffff')
        text(ctx, 'Aggiungi qui il tuo ordine', bx + 80, y + 66, 15, '#ffe3df', 'normal')
        text(ctx, 'cicciofranz.github.io/ordine-pizze', bx + 16, y + 112, 15, '#1f6f5c', 'normal')
        text(ctx, 'Tocca il link e scegli la tua pizza', bx + 16, y + 136, 15, '#5f5a55', 'normal')
        ctx.restore()
    ctx.restore()

def s_chat():
    T = 9.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#2b2442'), (1, '#6b3f73')])
        rnd = random.Random(8)
        for i in range(40):
            circle(c, rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(20, 70), rnd.choice(['#ffd27a', '#ff8a5a', '#7fd3ff']), 0.06)
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B)
        px, py, pw, ph = 420, 40 + (1 - ease(t / 0.6)) * 80, 440, 660
        ctx.save(); ctx.translate(640, 20); ctx.scale(0.86, 0.86); ctx.translate(-640, -20)
        sx, sy, sw, sh = phone_frame(ctx, px, py, pw, ph)
        chat_screen(ctx, sx, sy, sw, sh, t)
        ctx.restore()
        # the four friends on the sides, popping as they reply
        for (who, nm, msg, t0), (x, y, face) in zip(MSGS, [(1030, 470, -1), (220, 360, 1), (230, 650, 1), (1050, 700, -1)]):
            a = ease((t - t0 + 0.2) / 0.4)
            if a > 0:
                ctx.save(); ctx.translate(x, y); ctx.scale(max(a, 1e-3), max(a, 1e-3)); ctx.translate(-x, -y)
                person(ctx, who, x, y, 1.0, 'stand', face=face, phone=True, talk=(t - t0) if 0 < t - t0 < 0.9 else 0)
                ctx.restore()
        caption(ctx, 'Sara lancia l’idea nel gruppo WhatsApp', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 7. APP
ORDERS = [('marco', 'Marco', 'Diavola', 7, 1.6, ['#d8452b', '#a3261b']),
          ('giulia', 'Giulia', 'Margherita', 6, 3.4, ['#d8452b', '#2f8f46']),
          ('luca', 'Luca', 'Quattro formaggi', 8, 5.2, ['#fbe9b7', '#f7d774', '#cfd8a8']),
          ('sara', 'Sara', 'Capricciosa', 8, 7.0, ['#d8452b', '#f3a3a3', '#8d6e63', '#1b1b1b'])]

def app_screen(ctx, sx, sy, sw, sh, t, highlight=None):
    src(ctx, '#ffffff'); rr(ctx, sx, sy, sw, sh, 26); ctx.fill()
    ctx.save(); rr(ctx, sx, sy, sw, sh, 26); ctx.clip()
    src(ctx, APP_RED); ctx.rectangle(sx, sy, sw, 190); ctx.fill()
    text(ctx, 'Stasera? Cosa mangiamo?', sx + 22, sy + 40, 15, '#ffffff')
    text(ctx, 'Pizza da Sara', sx + 22, sy + 84, 34, '#ffffff')
    text(ctx, 'Stasera Pizza? · ritiro alle 20:30', sx + 22, sy + 110, 15, '#ffe3df', 'normal')
    n = sum(1 for o in ORDERS if t >= o[4]); tot = sum(o[3] for o in ORDERS if t >= o[4])
    for i, (v, l) in enumerate([(str(n), 'pizze'), (str(n), 'ordini'), (f'€{tot},00', 'totale')]):
        text(ctx, v, sx + 22 + i * 120, sy + 152, 28, '#ffffff'); text(ctx, l, sx + 22 + i * 120, sy + 174, 14, '#ffe3df', 'normal')
    # menu cards
    text(ctx, 'Il tuo ordine', sx + 22, sy + 228, 20, '#1d1716')
    menu = [('Margherita', 6, ['#d8452b', '#2f8f46']), ('Diavola', 7, ['#d8452b', '#a3261b']), ('Capricciosa', 8, ['#d8452b', '#f3a3a3', '#8d6e63', '#1b1b1b']), ('Quattro formaggi', 8, ['#fbe9b7', '#f7d774', '#cfd8a8'])]
    for i, (nm, p, tops) in enumerate(menu):
        cx = sx + 18 + (i % 2) * (sw / 2 - 6); cy = sy + 244 + (i // 2) * 72
        on = highlight == nm
        src(ctx, '#fbe6e4' if on else '#fff8f6'); rr(ctx, cx, cy, sw / 2 - 24, 62, 12); ctx.fill()
        ctx.set_line_width(2); src(ctx, APP_RED if on else '#eadedb'); rr(ctx, cx, cy, sw / 2 - 24, 62, 12); ctx.stroke()
        pizza_icon(ctx, cx + 30, cy + 31, 20, tops)
        text(ctx, nm if len(nm) < 13 else 'Quattro form.', cx + 58, cy + 28, 15, '#1d1716')
        text(ctx, f'€{p},00', cx + 58, cy + 48, 13, '#6d625f', 'normal')
    text(ctx, 'Ordini raccolti', sx + 22, sy + 420, 20, '#1d1716')
    y = sy + 436
    for who, nm, pz, p, t0, tops in ORDERS:
        d = t - t0
        if d < 0: continue
        a = ease(d / 0.35)
        ctx.save(); ctx.translate((1 - a) * 60, 0)
        src(ctx, '#fff8f6', a); rr(ctx, sx + 16, y, sw - 32, 52, 10); ctx.fill()
        pizza_icon(ctx, sx + 42, y + 26, 16, tops)
        text(ctx, nm, sx + 68, y + 22, 16, '#1d1716', a=a)
        text(ctx, '1× ' + pz, sx + 68, y + 42, 14, '#6d625f', 'normal', a=a)
        text(ctx, f'€{p},00', sx + sw - 30, y + 32, 16, '#1d1716', align='right', a=a)
        ctx.restore()
        y += 58
    ctx.restore()

def s_app():
    T = 10.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#fbe6e4'), (1, '#f6c9c3')])
        rnd = random.Random(4)
        for i in range(18):
            pizza_icon(c, rnd.uniform(0, W), rnd.uniform(0, H), rnd.uniform(14, 28), ['#d8452b', '#2f8f46'])
        src(c, '#ffffff', 0.55); c.rectangle(-W, -H, 3 * W, 3 * H); c.fill()
    B = bg_cache(bg)
    seats = [(170, 300, 1), (170, 640, 1), (1110, 300, -1), (1110, 640, -1)]
    def f(ctx, t):
        paint(ctx, B)
        px, py, pw, ph = 430, 20, 420, 700
        ctx.save(); ctx.translate(640, 16); ctx.scale(0.85, 0.85); ctx.translate(-640, -16)
        sx, sy, sw, sh = phone_frame(ctx, px, py, pw, ph)
        hl = None
        for o in ORDERS:
            if o[4] - 0.7 < t < o[4]: hl = o[2] if o[2] != 'Quattro formaggi' else 'Quattro formaggi'
        app_screen(ctx, sx, sy, sw, sh, t, hl)
        ctx.restore()
        for (who, nm, pz, p, t0, tops), (x, y, face) in zip(ORDERS, seats):
            person(ctx, who, x, y, 1.0, 'stand', face=face, phone=True, talk=(t - t0 + 0.6) if 0 < t - t0 + 0.6 < 1.0 else 0)
            d = t - (t0 - 0.6)
            if d > 0:
                a = back(d / 0.35) * (1 - ease((d - 2.4) / 0.4))
                if a > 0:
                    bx = x + (50 if face > 0 else -50 - 190); by = y - 250
                    ctx.save(); ctx.translate(bx + 95, by + 30); ctx.scale(max(a, 1e-3), max(a, 1e-3)); ctx.translate(-(bx + 95), -(by + 30))
                    src(ctx, '#ffffff'); rr(ctx, bx, by, 190, 60, 18); ctx.fill()
                    pizza_icon(ctx, bx + 32, by + 30, 18, tops)
                    text(ctx, pz if len(pz) < 12 else '4 formaggi', bx + 58, by + 37, 18, '#1d1716')
                    ctx.restore()
        caption(ctx, 'Ognuno sceglie la sua pizza dall’app', t, T, 'Niente più 100 messaggi nel gruppo')
        fade(ctx, t, T)
    return T, f

# =========================================================== 8. SUMMARY + DELIVERY ORDER
def s_order():
    T = 8.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#2b2442'), (1, '#4a3a6a')])
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B)
        px, py, pw, ph = 430, 20, 420, 700
        ctx.save(); ctx.translate(640, 16); ctx.scale(0.85, 0.85); ctx.translate(-640, -16)
        sx, sy, sw, sh = phone_frame(ctx, px, py, pw, ph)
        sw_t = ease((t - 4.0) / 0.6)  # slide to delivery screen
        ctx.save(); rr(ctx, sx, sy, sw, sh, 26); ctx.clip()
        # summary screen
        ctx.save(); ctx.translate(-sw * sw_t, 0)
        src(ctx, '#efe7de'); ctx.rectangle(sx, sy, sw, sh); ctx.fill()
        src(ctx, '#1f6f5c'); ctx.rectangle(sx, sy, sw, 86); ctx.fill()
        text(ctx, 'Amici di sempre', sx + 24, sy + 54, 22, '#ffffff')
        a = back((t - 0.5) / 0.4)
        if a > 0:
            bx, by, bw, bh = sx + 24, sy + 110, sw - 48, 420
            ctx.save(); ctx.translate(bx + bw, by); ctx.scale(max(a, 1e-3), max(a, 1e-3)); ctx.translate(-(bx + bw), -by)
            src(ctx, '#d9fdd3'); rr(ctx, bx, by, bw, bh, 16); ctx.fill()
            lines = [('Pizza da Sara — riepilogo', 18, True), ('4 pizze · 4 ordini · totale €29,00', 15, False), ('', 10, False),
                     ('Da ordinare in pizzeria', 16, True), ('1× Capricciosa', 15, False), ('1× Diavola', 15, False), ('1× Margherita', 15, False), ('1× Quattro formaggi', 15, False), ('', 10, False),
                     ('Quanto paga ciascuno', 16, True), ('Giulia €6 · Luca €8', 15, False), ('Marco €7 · Sara €8', 15, False)]
            yy = by + 34
            for s_, sz, b in lines:
                text(ctx, s_, bx + 18, yy, sz, '#1d1716', 'bold' if b else 'normal'); yy += sz + 12
            ctx.restore()
        ctx.restore()
        # delivery screen (generic service, orange)
        ctx.save(); ctx.translate(sw * (1 - sw_t), 0)
        src(ctx, '#ffffff'); ctx.rectangle(sx, sy, sw, sh); ctx.fill()
        src(ctx, '#f28c28'); ctx.rectangle(sx, sy, sw, 150); ctx.fill()
        text(ctx, 'Consegna a domicilio', sx + 24, sy + 70, 26, '#ffffff')
        text(ctx, 'Pizzeria del Borgo → Casa di Sara', sx + 24, sy + 104, 15, '#fff1e0', 'normal')
        steps = [('Ordine inviato', 4.8), ('La pizzeria sta preparando', 5.6), ('Il rider è partito', 6.6)]
        for i, (lab, t0) in enumerate(steps):
            on = t >= t0
            y = sy + 200 + i * 70
            circle(ctx, sx + 44, y, 14, '#f28c28' if on else '#e6e0da')
            if on:
                ctx.set_line_width(3); src(ctx, '#ffffff'); ctx.move_to(sx + 37, y); ctx.line_to(sx + 42, y + 6); ctx.line_to(sx + 52, y - 6); ctx.stroke()
            text(ctx, lab, sx + 72, y + 7, 18, '#1d1716' if on else '#9a918c', 'bold' if on else 'normal')
        text(ctx, 'Arrivo previsto', sx + 24, sy + 450, 16, '#6d625f', 'normal')
        text(ctx, '20:30', sx + 24, sy + 500, 44, '#1d1716')
        prog = clamp((t - 4.8) / 3.0)
        src(ctx, '#f1ebe6'); rr(ctx, sx + 24, sy + 530, sw - 48, 12, 6); ctx.fill()
        src(ctx, '#f28c28'); rr(ctx, sx + 24, sy + 530, (sw - 48) * prog, 12, 6); ctx.fill()
        ctx.restore()
        ctx.restore()
        ctx.restore()
        person(ctx, 'sara', 1060, 660, 1.2, 'stand', face=-1, phone=True, talk=(t - 0.3) if 0.3 < t < 1.2 else 0)
        if t < 4.2: caption(ctx, 'Sara manda il riepilogo nel gruppo', t, 4.4)
        else: caption(ctx, 'e ordina la consegna a domicilio', t - 4.0, T - 4.0)
        fade(ctx, t, T)
    return T, f

# =========================================================== 9. RIDER at night
def s_rider():
    T = 7.0
    def far(c):
        vgrad(c, 0, 0, W, H, [(0, '#0f1430'), (0.7, '#2b2f5e'), (1, '#3e3a6a')])
        moon(c, 1060, 130, 40)
    F = bg_cache(far)
    def f(ctx, t):
        paint(ctx, F); stars(ctx, t, 90, 6, 0, 380)
        o1, o2, o3 = t * 15, t * 45, t * 160
        hill(ctx, 430, 40, 0.004, 1.3, '#232a4a', off=o1)
        for k in range(10):
            x = (k * 170 - o1) % (W + 200) - 100
            if k % 3 == 1: farmhouse_small(ctx, x, hill_y(x, 430, 40, 0.004, 1.3, o1) + 6, 0.55, wall='#4a4470', lit=True)
        hill(ctx, 500, 34, 0.006, 3.1, '#1c2440', off=o2)
        for k in range(14):
            x = (k * 120 - o2) % (W + 240) - 120
            cypress(ctx, x, hill_y(x, 500, 34, 0.006, 3.1, o2) + 6, 80, '#0f1a24')
        src(ctx, '#3a3550'); ctx.rectangle(0, 600, W, 50); ctx.fill()
        src(ctx, '#fff6d8', 0.4); ctx.set_line_width(4)
        for k in range(14):
            x = (k * 120 - o3) % (W + 120) - 60
            ctx.move_to(x, 625); ctx.line_to(x + 50, 625); ctx.stroke()
        src(ctx, '#151a2c'); ctx.rectangle(0, 650, W, 70); ctx.fill()
        for k in range(8):
            x = (k * 220 - o3 * 1.2) % (W + 440) - 220
            cypress(ctx, x, 690, 190, '#0b121a')
        sx = 300 + 180 * math.sin(t * 0.4)
        scooter(ctx, sx, 640 + 2 * math.sin(t * 20), 1.15, t)
        caption(ctx, 'La pizza viaggia verso la campagna', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 10. FARMHOUSE exterior
def s_house():
    T = 6.0
    def bg(c):
        vgrad(c, 0, 0, W, H, [(0, '#0f1430'), (1, '#2e3364')])
        moon(c, 180, 120, 36)
        hill(c, 520, 30, 0.004, 0.2, '#1c2440')
        for x in (90, 140, 1120, 1170, 1220): cypress(c, x, 560, 200, '#0d1620')
        # casale
        src(c, '#cdb48c'); c.rectangle(320, 300, 640, 290); c.fill()
        src(c, '#b8996e')
        rnd = random.Random(1)
        for i in range(90):
            c.rectangle(rnd.uniform(325, 940), rnd.uniform(305, 580), rnd.uniform(16, 34), 8); c.fill()
        src(c, '#8f3f25'); c.move_to(296, 300); c.line_to(640, 200); c.line_to(984, 300); c.close_path(); c.fill()
        src(c, '#cdb48c'); c.rectangle(760, 170, 50, 80); c.fill()
        src(c, '#8f3f25'); c.rectangle(752, 162, 66, 14); c.fill()
        # windows (warm)
        for (x, y) in [(380, 350), (520, 350), (760, 350), (880, 350), (380, 470), (880, 470)]:
            src(c, '#ffcf7a'); rr(c, x, y, 52, 70, 6); c.fill()
            src(c, '#3f6b46'); c.rectangle(x - 16, y, 14, 70); c.fill(); c.rectangle(x + 54, y, 14, 70); c.fill()
            src(c, '#b3743a'); c.set_line_width(3); c.move_to(x + 26, y); c.line_to(x + 26, y + 70); c.stroke()
        src(c, '#3a2a1e'); c.rectangle(0, 590, W, 130); c.fill()
        src(c, '#6b5a44'); c.move_to(560, 590); c.line_to(720, 590); c.line_to(800, 720); c.line_to(480, 720); c.close_path(); c.fill()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B); stars(ctx, t, 50, 12, 0, 220)
        # chimney smoke
        for k in range(6):
            d = (t * 0.5 + k / 6) % 1
            circle(ctx, 785 + 30 * d + 8 * math.sin(t + k), 150 - 120 * d, 10 + 22 * d, '#d0d4e8', 0.22 * (1 - d))
        string_lights(ctx, 300, 300, 640, 205, 30, 16, t, 2, 4)
        string_lights(ctx, 640, 205, 980, 300, 30, 16, t, 4, 4)
        # door: opens at 3.4s
        op = ease((t - 3.4) / 0.6)
        src(ctx, '#ffcf7a'); ctx.move_to(600, 590); ctx.line_to(600, 500); ctx.arc(640, 500, 40, math.pi, 2 * math.pi); ctx.line_to(680, 590); ctx.close_path(); ctx.fill()
        if op > 0:
            g = cairo.LinearGradient(640, 590, 640, 720); g.add_color_stop_rgba(0, 1, 0.82, 0.48, 0.5 * op); g.add_color_stop_rgba(1, 1, 0.82, 0.48, 0)
            ctx.move_to(600, 590); ctx.line_to(680, 590); ctx.line_to(760, 720); ctx.line_to(520, 720); ctx.close_path(); ctx.set_source(g); ctx.fill()
            person(ctx, 'sara', 640, 592, 0.75, 'stand', face=-1, wave=t)
        k = 1 - 0.85 * op
        src(ctx, '#6b3f22')
        ctx.save(); ctx.translate(600, 0); ctx.scale(k, 1); ctx.translate(-600, 0)
        ctx.move_to(600, 590); ctx.line_to(600, 500); ctx.arc(640, 500, 40, math.pi, math.pi * 1.5); ctx.line_to(640, 590); ctx.close_path(); ctx.fill(); ctx.restore()
        ctx.save(); ctx.translate(680, 0); ctx.scale(k, 1); ctx.translate(-680, 0)
        ctx.move_to(680, 590); ctx.line_to(680, 500); ctx.arc_negative(640, 500, 40, 0, -math.pi * 0.5); ctx.line_to(640, 590); ctx.close_path(); ctx.fill(); ctx.restore()
        # wreath
        if op < 0.3:
            ctx.set_line_width(12); src(ctx, '#2a7a3e'); ctx.arc(640, 480, 18, 0, 2 * math.pi); ctx.stroke()
            for j in range(6): circle(ctx, 640 + 18 * math.cos(j), 480 + 18 * math.sin(j), 3.5, '#e53935')
        # scooter arrives
        u = ease(t / 2.8)
        scooter(ctx, -120 + 520 * u, 690, 0.9, t, beam=t < 2.8)
        if 3.0 < t:
            d = t - 3.0
            if d < 1.2:
                a = 1 - d / 1.2
                text(ctx, 'Ding dong!', 820, 470 - d * 30, 34, '#ffd27a', a=a)
        caption(ctx, 'Arrivate! Tutti a casa di Sara', t, T)
        fade(ctx, t, T)
    return T, f

# =========================================================== 11. INTERIOR party
def s_party():
    T = 9.0
    def bg(c):
        src(c, '#7a5a44'); c.rectangle(-W, -H, 3 * W, 3 * H); c.fill()
        rnd = random.Random(3)
        src(c, '#8d6a50')
        for i in range(120):
            rr(c, rnd.uniform(0, W), rnd.uniform(0, 520), rnd.uniform(40, 90), rnd.uniform(18, 30), 6); c.fill()
        # beams
        src(c, '#4a3322')
        for x in range(0, W, 160): c.rectangle(x, 0, 30, 40); c.fill()
        c.rectangle(0, 30, W, 18); c.fill()
        # fireplace
        src(c, '#c9b49a'); c.rectangle(80, 220, 380, 320); c.fill()
        src(c, '#b19c80'); c.rectangle(60, 200, 420, 30); c.fill()
        src(c, '#2a1d16'); c.move_to(140, 540); c.line_to(140, 340); c.curve_to(140, 300, 400, 300, 400, 340); c.line_to(400, 540); c.close_path(); c.fill()
        src(c, '#5a3a22'); rr(c, 170, 500, 200, 22, 8); c.fill(); rr(c, 190, 485, 170, 20, 8); c.fill()
        # window
        vgrad(c, 980, 140, 220, 200, [(0, '#0f1430'), (1, '#2e3364')])
        c.save(); c.rectangle(980, 140, 220, 200); c.clip(); stars(c, 0, 20, 2, 140, 340); cypress(c, 1060, 340, 120, '#0d1620'); c.restore()
        src(c, '#e6d5b8'); c.set_line_width(10); c.rectangle(980, 140, 220, 200); c.stroke()
        c.move_to(1090, 140); c.line_to(1090, 340); c.stroke()
        # floor
        src(c, '#5a3f2e'); c.rectangle(0, 540, W, 180); c.fill()
        src(c, '#4a3322'); c.set_line_width(2)
        for x in range(-200, W + 200, 90): c.move_to(x, 540); c.line_to(x - 140, 720); c.stroke()
    B = bg_cache(bg)
    def f(ctx, t):
        paint(ctx, B)
        # fire
        g = cairo.RadialGradient(270, 470, 10, 270, 470, 360)
        fl = 0.32 + 0.06 * math.sin(t * 9) + 0.04 * math.sin(t * 23)
        g.add_color_stop_rgba(0, 1, 0.6, 0.2, fl); g.add_color_stop_rgba(1, 1, 0.6, 0.2, 0)
        ctx.set_source(g); ctx.paint()
        for k in range(7):
            x = 200 + k * 24; h = 70 + 30 * math.sin(t * 8 + k * 1.3) + (k % 3) * 10
            ctx.move_to(x - 16, 495); ctx.curve_to(x - 18, 495 - h * 0.5, x - 2, 495 - h * 0.7, x, 495 - h); ctx.curve_to(x + 4, 495 - h * 0.7, x + 18, 495 - h * 0.5, x + 16, 495); ctx.close_path()
            src(ctx, ['#ff7a1a', '#ffb030', '#ffd45a'][k % 3], 0.9); ctx.fill()
        # garland on mantel
        for k in range(14):
            circle(ctx, 80 + k * 30, 212 + 8 * math.sin(k), 12, '#2a7a3e')
            on = 0.5 + 0.5 * math.sin(t * 4 + k)
            circle(ctx, 80 + k * 30, 216, 4, ['#ff5a5a', '#ffd45a', '#5ad1ff'][k % 3], 0.5 + 0.5 * on)
        # stockings
        for k, colr in enumerate(['#d7261e', '#2e7d5b', '#f2c14e']):
            x = 150 + k * 110
            src(ctx, colr); rr(ctx, x, 236, 30, 46, 8); ctx.fill(); rr(ctx, x, 270, 48, 20, 10); ctx.fill()
            src(ctx, '#ffffff'); ctx.rectangle(x - 2, 230, 34, 12); ctx.fill()
        xmas_tree(ctx, 1150, 560, 1.6, t)
        # table + friends
        people = [('marco', 560, 520, 1), ('giulia', 900, 520, -1)]
        for nm, x, y, face in people:
            person(ctx, nm, x, y + 70, 1.05, 'stand', face=face, arm_up=0.6 + 0.2 * math.sin(t * 3 + x), talk=t if (int(t * 1.3) + (x > 700)) % 2 == 0 else 0)
        src(ctx, '#8a5a3a'); rr(ctx, 440, 540, 600, 30, 8); ctx.fill()
        src(ctx, '#6b4423'); ctx.rectangle(470, 570, 22, 140); ctx.fill(); ctx.rectangle(990, 570, 22, 140); ctx.fill()
        # pizza boxes
        tops = [['#d8452b', '#a3261b'], ['#d8452b', '#2f8f46'], ['#fbe9b7', '#f7d774', '#cfd8a8'], ['#d8452b', '#f3a3a3', '#8d6e63', '#1b1b1b']]
        for k in range(4):
            bx = 470 + k * 140
            src(ctx, '#f0e4cf'); ctx.rectangle(bx, 525, 120, 18); ctx.fill()
            src(ctx, '#e2d3b8'); ctx.move_to(bx, 525); ctx.line_to(bx + 10, 470); ctx.line_to(bx + 130, 470); ctx.line_to(bx + 120, 525); ctx.close_path(); ctx.fill()
            ctx.save(); ctx.translate(bx + 60, 528); ctx.scale(1, 0.28); pizza_icon(ctx, 0, 0, 52, tops[k]); ctx.restore()
        # front friends (seen from behind-ish, smaller detail)
        person(ctx, 'luca', 610, 720, 1.15, 'stand', face=1, arm_up=0.9 + 0.25 * math.sin(t * 5))
        person(ctx, 'sara', 860, 720, 1.15, 'stand', face=-1, arm_up=0.9 + 0.25 * math.sin(t * 5 + 1))
        # "Cin cin" / cheers sparkles
        if t > 4.5:
            for k in range(14):
                d = (t - 4.5) * 0.8 + k * 0.07
                x = 740 + 260 * math.cos(k * 2.3) * min(1, d)
                y = 330 + 140 * math.sin(k * 1.7) * min(1, d) - 30 * d
                circle(ctx, x, y, 5, ['#ffd45a', '#ff5a5a', '#5ad1ff', '#7dff8a'][k % 4], clamp(1.4 - d * 0.5))
        caption(ctx, 'Buona serata, ragazzi!', t, T)
        fade(ctx, t, T, 0.35, 0.6)
    return T, f

# =========================================================== 12. END CARD
def s_end():
    T = 7.0
    def f(ctx, t):
        src(ctx, '#2b2624'); ctx.paint()
        a = ease(t / 0.6)
        cx, cy = W / 2, 250
        s = 0.9 + 0.1 * back(t / 0.7)
        ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s)
        ctx.set_line_width(10); src(ctx, '#ffffff', a)
        ctx.move_to(-150, -90); ctx.line_to(-150, -20); ctx.stroke(); ctx.move_to(-165, -90); ctx.line_to(-165, -40); ctx.stroke(); ctx.move_to(-135, -90); ctx.line_to(-135, -40); ctx.stroke()
        ctx.move_to(-150, -20); ctx.line_to(-150, 110); ctx.stroke()
        ctx.move_to(150, 110); ctx.line_to(150, -90); ctx.curve_to(128, -70, 122, -30, 122, 0); ctx.line_to(150, 0); ctx.stroke()
        circle(ctx, 0, 10, 100, '#d7261e', a)
        ctx.set_line_width(10); src(ctx, '#ffffff', a); ctx.arc(0, 10, 100, 0, 2 * math.pi); ctx.stroke()
        ctx.set_line_width(5); src(ctx, '#ffffff', 0.5 * a); ctx.arc(0, 10, 74, 0, 2 * math.pi); ctx.stroke()
        text(ctx, '?', 0, 44, 96, '#ffffff', align='center', a=a)
        ctx.restore()
        a2 = ease((t - 0.6) / 0.6)
        text(ctx, 'Stasera? Cosa mangiamo?', W / 2, 455, 54, '#ffffff', align='center', a=a2)
        text(ctx, 'Pizza · Sushi · Piadina · Hamburger · Poke', W / 2, 500, 24, '#ffd27a', 'normal', 'center', a2)
        a3 = ease((t - 1.4) / 0.6)
        text(ctx, 'Ordini di gruppo, riepilogo su WhatsApp, pagamenti facili.', W / 2, 560, 24, '#e9dfd9', 'normal', 'center', a3)
        src(ctx, '#1f9d55', a3); w = text_w(ctx, 'cicciofranz.github.io/ordine-pizze', 26) + 60
        rr(ctx, (W - w) / 2, 592, w, 56, 28); ctx.fill()
        text(ctx, 'cicciofranz.github.io/ordine-pizze', W / 2, 629, 26, '#ffffff', align='center', a=a3)
        fade(ctx, t, T, 0.5, 0.8)
    return T, f

SCENES = [('01_title', s_title), ('02_piazza', s_piazza), ('03_office', s_office), ('04_study', s_study), ('05_bike', s_bike),
          ('06_chat', s_chat), ('07_app', s_app), ('08_order', s_order), ('09_rider', s_rider), ('10_house', s_house),
          ('11_party', s_party), ('12_end', s_end)]
