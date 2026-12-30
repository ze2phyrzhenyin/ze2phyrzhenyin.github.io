"""The things the buyers ask for."""
import math, bpy
from kit import *
# ---- three priority projects ---------------------------------------------------------------
def handle(x, y, z, w, m='steel'): rod((x-w/2, y, z), (x+w/2, y, z), .013, m); [rod((x+s*(w/2-.02), y, z), (x+s*(w/2-.02), y+.05, z), .009, m) for s in (-1, 1)]
def bowl(x, y, z, r, m='white'): turn(x, y, z, [(0, .01), (r*.45, 0), (r*.5, .012), (r*.86, r*.42), (r, r*.72), (r*.955, r*.72), (r*.8, r*.42), (r*.42, .04), (0, .035)], m)
def cup(x, y, z, r, h, m='white'):
    turn(x, y, z, [(0, 0), (r*.8, 0), (r*.88, .012), (r, h), (r*.93, h), (r*.82, .025), (0, .025)], m); tube([(x+r*.93, y, z+h*.78), (x+r*1.5, y, z+h*.72), (x+r*1.5, y, z+h*.34), (x+r*.9, y, z+h*.24)], r*.11, m)
def plate(x, y, z, r): turn(x, y, z, [(0, 0), (r*.55, 0), (r, .035), (r, .043), (r*.55, .014), (0, .012)], 'white')
def jar(x, y, z, r, h): turn(x, y, z, [(0, 0), (r, 0), (r, h*.82), (r*.8, h*.9)], 'smoke'); disc(x, y, z+h*.88, r*.84, h*.13, 'dark')
def kitchen():
    W, D, H = 4.1, .66, .92
    box(0, .36, 0, W, .06, 2.86, 'wall', .01)                                             # back panel
    box(0, .02, 0, W-.1, D-.12, .1, 'dark')
    cx = [-1.64, -.82, 0, .82, 1.64]; cw = .8
    for i, x in enumerate(cx):
        box(x, .04, .1, cw, D-.1, H-.14, 'body', .006)
        f = -.285
        if i == 0:
            for k, (z, h) in enumerate(((.12, .27), (.40, .22), (.63, .22))):
                o = .40 if k == 2 else .17 if k == 1 else 0
                box(x, f-o, z, cw-.02, .035, h, 'front', .008); handle(x, f-o-.065, z+h-.055, .34)
                if o:
                    box(x, f-o/2+.02, z+.03, cw-.1, o, .02, 'dark', .004); [box(x+s*(cw/2-.05), f-o/2+.02, z+.03, .02, o, .14, 'body', .004) for s in (-1, 1)]
                if k == 2: bowl(x-.2, f-.2, z+.055, .13); bowl(x-.2, f-.2, z+.10, .13); cup(x+.05, f-.2, z+.055, .06, .13); 
        elif i == 2:
            box(x, f, .12, cw-.02, .04, .62, 'dark', .012); box(x, f-.022, .2, cw-.18, .012, .36, 'glass', .02); handle(x, f-.075, .665, .56)
            box(x, f, .76, cw-.02, .035, .1, 'dark', .008); [disc_f(x+q, f-.018, .81, .026) for q in (-.26, -.16, .16, .26)]
        elif i == 3:
            box(x+cw/4, f, .12, cw/2-.015, .035, .73, 'front', .008); handle_v(x+.05, f-.06, .66)
            box(x-cw/4, .0, .12, cw/2-.02, .5, .72, 'inside', .004); [plate(x-cw/4, -.05, .48+q*.028, .15) for q in range(6)]; box(x-cw/4, -.02, .46, cw/2-.03, .5, .018, 'front', .003); bowl(x-.27, -.06, .13, .11); bowl(x-.13, -.0, .13, .1)
            with at(x-cw/2+.01, f, 0, rz=-112): box(cw/4, 0, .12, cw/2-.015, .035, .73, 'front', .008); handle_v(cw/2-.07, -.06, .66)
        else:
            for s in (-1, 1): box(x+s*cw/4, f, .12, cw/2-.015, .035, .73, 'front', .008); handle_v(x+s*.05, f-.06, .66)
    box(0, .015, H-.04, W+.02, D+.02, .055, 'stone', .008); T = H+.015
    box(-.82, .0, T-.012, .56, .4, .016, 'dark', .02); box(-.82, .0, T-.0135, .5, .34, .02, 'black', .02)
    tube([(-.82, .24, T), (-.82, .24, T+.3), (-.82, .17, T+.42), (-.82, .05, T+.40), (-.82, .02, T+.31)], .018, 'steel'); rod((-.7, .24, T), (-.7, .24, T+.07), .016, 'steel')
    box(0, .0, T, .62, .46, .012, 'black', .02); [ring(q, r_, T+.0135, a) for q, r_, a in ((-.15, .1, .085), (.16, .1, .07), (-.15, -.1, .07), (.16, -.1, .09))]
    turn(-.15, .1, T+.016, [(0, 0), (.115, 0), (.125, .012), (.125, .16), (.133, .165), (.12, .165), (.115, .02), (0, .02)], 'steel'); turn(-.15, .1, T+.18, [(.13, 0), (.12, .015), (.05, .045), (0, .05)], 'steel'); disc(-.15, .1, T+.23, .022, .03, 'dark')
    [handle_o(-.15+s*.15, .1, T+.14) for s in (-1, 1)]
    # wall side
    box(0, .14, 1.98, .74, .42, .1, 'steel', .01); box(0, .2, 2.08, .34, .3, .78, 'steel', .01)
    for x in (-1.64, -.82): 
        box(x, .16, 1.92, cw-.01, .34, .78, 'body', .006); [box(x+s*cw/4, -.02, 1.93, cw/2-.015, .03, .76, 'front', .008) for s in (-1, 1)]
    box(1.24, .2, 1.78, 1.56, .27, .04, 'wood', .006); box(1.24, .2, 2.26, 1.56, .27, .04, 'wood', .006)
    [plate_v(.66+q*.045, .2, 1.95) for q in range(5)]; [jar(1.06+q*.17, .2, 1.82, .065, .2-.02*q) for q in range(3)]; [cup(1.62+q*.19, .2, 1.82, .058, .12) for q in range(2)]
    bowl(.68, .2, 2.3, .15); bowl(.68, .2, 2.345, .15); [jar(1.1+q*.15, .2, 2.3, .055, .24) for q in range(2)]; turn(1.68, .2, 2.3, [(0, 0), (.09, 0), (.13, .12), (.06, .25), (.045, .33), (.055, .34)], 'dark')
    box(1.5, .1, T, .5, .3, .025, 'wood', .008); turn(1.5, .1, T+.025, [(0, 0), (.05, .0), (.055, .01), (.055, .16), (.03, .2), (.028, .27), (0, .27)], 'smoke')
    # the cup being moved: from the drawer to the worktop
    a, b = Vector((-1.46, -.55, .86)), Vector((-.02+.86, -.12, T+.0)); 
    with part('dots'):
      for i in range(1, 25):
        t = i/25; p = a.lerp(b, t)+Vector((0, -.12*math.sin(math.pi*t), .62*math.sin(math.pi*t)))
        ball(p.x, p.y, p.z, .0135, 'glow')
    t = .52; p = a.lerp(b, t)+Vector((0, -.12, .62)); 
    with part('cup'), at(p.x, p.y, p.z-.08, ry=-10): cup(0, 0, 0, .085, .18, 'yellow')
    turn(b.x, b.y, b.z+.004, [(.1, 0), (.115, 0), (.115, .004), (.1, .004)], 'glow')
def disc_f(x, y, z, r):
    with at(x, y, z, rx=90): disc(0, 0, 0, r, .03, 'steel', 24, .005)
def handle_v(x, y, z): rod((x, y, z-.14), (x, y, z+.14), .012, 'steel'); [rod((x, y, z+s*.12), (x, y+.05, z+s*.12), .008, 'steel') for s in (-1, 1)]
def handle_o(x, y, z): tube([(x-.03, y-.04, z), (x+(.03 if x > -.15 else -.03), y, z), (x-.03, y+.04, z)], .009, 'dark')
def ring(x, y, z, r): turn(x, y, z, [(r-.006, 0), (r, 0), (r, .002), (r-.006, .002)], 'steel')
def plate_v(x, y, z):
    with at(x, y, z, ry=82): plate(0, 0, 0, .15)
def window(w, h, bar=.16):
    """a browser window, front face looking at -y, lower left corner at the origin"""
    box(w/2, 0, 0, w, .1, h, 'slab', .045, 5); box(w/2, -.055, h-bar-.03, w-.06, .012, bar, 'dark', .03)
    for i in range(3):
        with at(.13+i*.1, -.062, h-bar/2-.03, rx=90): disc(0, 0, 0, .026, .012, 'grey', 24, .004)
    box(w*.52, -.064, h-bar/2-.075, w*.5, .012, .09, 'body', .03)
def put(x, z, w, h, m='body', out=.03, b=.014): return box(x+w/2, -.05-out/2, z, w, out, h, m, b)
def person(x, z, r=.05, m='grey'):
    with at(x, -.075, z+r*1.1, rx=90): disc(0, 0, 0, r*.62, .03, m, 28, .006)
    put(x-r*.95, z-r*1.0, r*1.9, r*1.15, m, .05, .03)
def pine(x, y, z, h, r):
    """maritime pine: bare trunk, flat crown"""
    tube([(x, y, z), (x+.012*h, y, z+h*.5), (x-.01, y, z+h*.86)], .017*max(h, .7), 'wood')
    for dx, dy, dz, k in ((0, 0, .9, 1), (-.62, .1, .8, .62), (.6, -.1, .82, .66), (.1, -.3, 1.0, .6)):
        o = ball(x+dx*r, y+dy*r, z+dz*h, r*k, 'leaf'); o.matrix_world = o.matrix_world@Matrix.Diagonal((1, 1, .42, 1))
def lattice(a, b, w, m, n, r=.012):
    """square truss from a to b"""
    a, b = Vector(a), Vector(b); d = (b-a).normalized(); u = Vector((0, 1, 0)); v = d.cross(u); c = [(u*i+v*j)*w/2 for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
    for q in c: rod(a+q, b+q, r, m)
    for k in range(n):
        p0, p1 = a.lerp(b, k/n), a.lerp(b, (k+1)/n)
        for i in range(4): rod(p0+c[i], p1+c[(i+1)%4], r*.55, m); rod(p0+c[i], p0+c[(i+1)%4], r*.55, m)
def vineyard(Z):
    import random; rnd = random.Random(4); H = .46                                   # vines on a slope, rows running to the back
    me = bpy.data.meshes.new('hill'); me.from_pydata([(.14, -1.04, Z), (2.91, -1.04, Z), (2.91, -.08, Z+H), (.14, -.08, Z+H), (.14, -.08, Z), (2.91, -.08, Z)], [], [(0, 1, 2, 3), (0, 3, 4), (1, 5, 2)]); obj(me, 'earth')
    lump = bpy.data.meshes.new('lump'); import bmesh; bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1); bm.to_mesh(lump); bm.free()
    P = [v.co.copy() for v in lump.vertices]; F = [tuple(p.vertices) for p in lump.polygons]
    for k in range(-7, 8):                                                             # each row is one leafy hedge: many small lumps melted together
        V, G = [], []
        for q in range(118):
            t = q/117; w = 1-.62*t; x = 1.525+k*.235*w; y = -1.0+.92*t
            if abs(x-1.525) > 1.36: continue
            z = Z+H*(t*.96+.03); r = .05*w+.009; swell = .82+.2*math.sin(q*.74+k*2.1)+rnd.uniform(-.1, .1)
            for _ in range(6):                                                         # leaves sit on the outside of the hedge
                a = rnd.uniform(-.35, 1.35)*math.pi; c = Vector((x+math.cos(a)*r*.8, y+rnd.uniform(-.012, .012), z+r*.95+math.sin(a)*r*.95*swell)); s = r*rnd.uniform(.24, .42); n = len(V); V += [c+p*s*rnd.uniform(.8, 1.2) for p in P]; G += [tuple(n+i for i in f) for f in F]
            c = Vector((x, y, z+r*.9)); n = len(V); V += [c+Vector((p.x*r*.8, p.y*r, p.z*r*.98*swell)) for p in P]; G += [tuple(n+i for i in f) for f in F]
        if not V: continue
        me = bpy.data.meshes.new('row'); me.from_pydata(V, [], G); o = obj(me, 'leaf', smooth=False); m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .0095; m.use_smooth_shade = True; m = o.modifiers.new('d', 'DECIMATE'); m.ratio = .3
    for x, y, h, r in ((.3, -.2, .8, .2), (.56, -.42, .62, .15), (.24, -.8, .74, .16), (2.6, -.2, .92, .22), (2.82, -.62, .8, .18)): pine(x, y, Z+H*(y+1.04)/.96, h, r)
def lock():
    box(2.2, -.2, 2.42, .46, .2, .4, 'yellow', .05, 5); box(2.2, -.31, 2.52, .035, .02, .11, 'black', .008)
    with at(2.2, -.29, 2.64, rx=90): disc(0, 0, 0, .05, .03, 'black', 28, .005)
    with part('shackle'): tube([(2.07, -.2, 2.8), (2.07, -.2, 2.98), (2.2, -.2, 3.1), (2.33, -.2, 2.98), (2.33, -.2, 2.8)], .036, 'steel')
def newsite():
    # the internal site behind: people of the house, locked
    with at(.02, 1.0, 0, rz=-9, k=.93):
        window(2.5, 2.75)
        for k in range(6):
            z = 2.14-.36*k; put(.12, z-.11, 2.26, .29, 'body', .03, .02); person(1.12, z+.02, .085, 'white'); put(1.3, z+.045, .62, .055, 'white', .05, .015); put(1.3, z-.05, .42, .04, 'dark', .045, .012)
        with part('lock'): lock()
    # the public site: the country comes out of the page
    with at(-2.16, 0, 0, rz=7, k=.95):
        window(3.05, 2.6)
        put(.14, 2.19, .2, .14, 'yellow', .04, .03); [put(1.3+.4*k, 2.23, .28, .055, 'white', .035, .02) for k in range(4)]
        put(.12, .98, 2.81, 1.12, 'black', .012, .02)
        with part('sun'), at(1.525, -.09, 1.74, rx=90): disc(0, 0, 0, .27, .03, 'yellow', 64, .01)
        Z = .98; box(1.525, -.56, Z-.07, 2.81, 1.0, .09, 'earth', .03, 5)
        with part('land'): vineyard(Z)
        put(.14, .76, 1.1, .07, 'white', .04, .02)
        for k in range(3): put(.14+.94*k, .14, .88, .5, 'body', .05, .025); put(.2+.94*k, .36, .76, .22, 'dark', .075, .015); put(.2+.94*k, .27, .5, .035, 'white', .07, .012); put(.2+.94*k, .2, .36, .025, 'white', .07, .01)
def oldsite():
    # a site on its servers; a crane puts one new block in the page
    for k in range(3):
        z = .02+.235*k; box(-.3, .1, z, 3.1, 1.0, .215, 'dark', .02); box(-.3, -.41, z+.02, 3.02, .02, .175, 'body', .01)
        for c in range(8): box(-1.57+.245*c, -.425, z+.045, .215, .014, .125, 'dark', .008); box(-1.57+.245*c-.075, -.436, z+.06, .02, .01, .095, 'white', .004)
        for c in range(3): ball(.62+.1*c, -.425, z+.107, .016, 'glow' if (c == 0 or (k == 1 and c == 1)) else 'grey')
        box(1.03, -.425, z+.05, .2, .014, .11, 'steel', .02)
    with at(-1.85, .1, .74):
        window(3.1, 2.2)
        put(.14, 1.79, .3, .1, 'white', .035, .03); [put(1.5+.36*k, 1.81, .26, .05, 'white', .03, .02) for k in range(4)]
        put(.14, .84, 1.36, .82, 'body', .04, .025); put(.2, .9, 1.24, .5, 'dark', .06, .02); put(.2, 1.47, .8, .06, 'white', .06, .015)
        put(1.62, .84, 1.34, .82, 'black', .012, .02)
        for u in (0, 1): put(1.62+1.31*u, .84, .03, .82, 'glow', .03, .005); put(1.62, .84+.79*u, 1.34, .03, 'glow', .03, .005)
        for k in range(4): put(.14+.71*k, .14, .65, .56, 'body', .04, .025); put(.2+.71*k, .4, .53, .24, 'dark', .06, .015); put(.2+.71*k, .29, .4, .035, 'white', .06, .01); put(.2+.71*k, .22, .28, .025, 'white', .06, .01)
    bx, by, bz = .44, -.55, 2.16; JZ = 3.86
    with part('block'), at(bx, by, bz, ry=-5, rz=-8):
        box(0, 0, 0, 1.3, .13, .78, 'yellow', .035, 5); box(-.2, -.07, .54, .72, .03, .075, 'black', .02); [box(-.26-.05*k, -.07, .39-.1*k, .6-.1*k, .02, .035, 'black', .012) for k in range(2)]; box(.4, -.07, .12, .34, .03, .13, 'black', .04)
    with part('hook'): [rod((bx+u*.55, by, bz+.78-u*.05), (bx, by, bz+1.2), .009, 'steel') for u in (-1, 1)]; box(bx, by, bz+1.17, .1, .08, .1, 'dark', .02)
    with part('cable'): rod((bx, by, bz+1.25), (bx, by, JZ), .009, 'steel')
    box(bx, by, JZ-.1, .26, .2, .06, 'dark', .015)
    mx = 1.68; box(mx, by, 0, .62, .62, .12, 'dark', .03); lattice((mx, by, .1), (mx, by, JZ+.1), .2, 'white', 15, .016); box(mx-.02, by-.18, JZ-.36, .26, .24, .3, 'front', .03); box(mx-.02, by-.305, JZ-.27, .2, .01, .17, 'black', .01)
    lattice((mx, by, JZ), (-1.5, by, JZ), .15, 'white', 16, .013); lattice((mx, by, JZ), (mx+.52, by, JZ), .15, 'white', 3, .013); box(mx+.42, by, JZ-.26, .24, .26, .3, 'dark', .02)
    rod((mx, by, JZ), (mx, by, JZ+.52), .022, 'white'); [rod((mx, by, JZ+.5), (x, by, JZ+.07), .008, 'steel') for x in (-.9, .3, mx+.48)]
# ---- the next deadlines, small ---------------------------------------------------------------
def wheel(x, y, r=.13):
    with at(x, y, r, rx=90): turn(0, 0, -.05, [(0, 0), (r*.92, 0), (r, .015), (r, .085), (r*.92, .1), (0, .1)], 'black', 36); turn(0, 0, .03, [(0, .03), (r*.5, .03), (r*.55, .02)], 'steel', 24)
def truck():
    box(.25, 0, .2, 1.5, .62, .85, 'front', .03); box(-.78, 0, .16, .46, .6, .66, 'body', .07, 5); box(-1.0, 0, .46, .03, .5, .26, 'black', .02); box(-.02, 0, .12, 1.9, .5, .07, 'dark'); [box(.25, -.312, .32+.16*k, 1.36, .006, .012, 'body', .002) for k in range(4)]
    [wheel(x, -.27) for x in (-.74, .45, .8)]; [wheel(x, .27) for x in (-.74, .45, .8)]
def headset():
    tube([(-.36, 0, .42), (-.35, 0, .78), (0, 0, 1.04), (.35, 0, .78), (.36, 0, .42)], .045, 'body')
    for s in (-1, 1):
        with at(s*.37, 0, .36, ry=90): turn(0, 0, -.08, [(0, 0), (.2, 0), (.225, .03), (.225, .13), (.2, .16), (0, .16)], 'front'); 
        with at(s*.29, 0, .36, ry=90): turn(0, 0, -.05, [(.08, 0), (.19, .0), (.21, .05), (.19, .1), (.08, .1)], 'black')
    tube([(-.4, -.05, .22), (-.38, -.3, .06), (-.12, -.42, .06)], .02, 'steel'); ball(-.1, -.42, .06, .045, 'dark')
def satellite():
    with at(0, 0, .62, rx=12, ry=-14, rz=24):
        box(0, 0, -.2, .36, .36, .42, 'gold', .02)
        for s in (-1, 1):
            rod((s*.18, 0, 0), (s*.34, 0, 0), .018, 'steel')
            for k in range(3): box(s*(.51+.34*k), 0, -.17, .32, .02, .34, 'cell', .006); [box(s*(.51+.34*k)-.1+.1*q, -.012, -.17, .006, .006, .34, 'grey', .001) for q in range(3)]
        turn(0, 0, .24, [(0, 0), (.1, .02), (.2, .09), (.25, .17), (.243, .17), (.19, .1), (.1, .032), (0, .015)], 'white'); rod((0, 0, .24), (0, 0, .46), .01, 'steel')
def ballot():
    box(0, 0, 0, .78, .56, .7, 'smoke', .02); box(0, 0, .7, .84, .62, .07, 'dark', .015); box(0, 0, .771, .4, .05, .004, 'black', .001); [box(-.1+.16*k, .02*k, .03+.03*k, .3, .2, .012, 'white', .002) for k in range(3)]
    with at(0, 0, .66, ry=5): box(0, 0, 0, .34, .012, .46, 'white', .003)
def idcard():
    with at(0, 0, .1, rx=-14, rz=-10):
        box(0, 0, 0, 1.0, .03, .66, 'front', .03); box(-.27, -.02, .16, .3, .012, .36, 'dark', .015); 
        with at(-.27, -.03, .4, rx=90): disc(0, 0, 0, .066, .014, 'grey', 28, .003)
        box(-.27, -.03, .18, .21, .014, .12, 'grey', .05); [box(.2, -.02, .44-.11*k, .44-.1*k, .012, .045, 'grey', .01) for k in range(3)]; box(.2, -.02, .08, .44, .012, .06, 'dark', .005); tube([(-.05, 0, .66), (-.1, 0, .9), (.1, 0, .9), (.05, 0, .66)], .012, 'dark')
def router():
    box(0, 0, 0, 1.0, .6, .16, 'body', .05, 5); [ball(-.3+.12*k, -.3, .09, .016, 'grey') for k in range(5)]
    for x, a in ((-.4, -14), (0, 0), (.4, 14)):
        with at(x, .22, .12, ry=a): box(0, 0, 0, .06, .03, .82, 'dark', .014)
def flood():
    box(0, 0, 0, 1.5, .9, .26, 'water', .02)
    for k in range(5): tube([(-.7+.35*q, -.36+.18*k, .262+.008*((q+k)%2)) for q in range(5)], .008, 'white')
    box(-.36, .1, .1, .5, .42, .5, 'front', .01); me = bpy.data.meshes.new('roof'); me.from_pydata([(-.66, -.16, .58), (-.06, -.16, .58), (-.36, -.16, .86), (-.66, .36, .58), (-.06, .36, .58), (-.36, .36, .86)], [], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)]); obj(me, 'dark', .012)
    box(-.36, -.115, .34, .12, .012, .16, 'black', .005); box(.36, -.05, 0, .2, .05, 1.14, 'white', .01); [box(.36-(.05 if k%2 else .02), -.08, .32+.085*k, .08 if k%2 else .14, .012, .018, 'black', .001) for k in range(9)]; box(.36, -.09, .7, .32, .02, .045, 'yellow', .004)
def townhall():
    box(0, 0, 0, 1.5, .8, .07, 'body', .01); box(0, 0, .07, 1.36, .7, .06, 'body', .01); box(0, .12, .13, 1.2, .42, .56, 'front', .01); box(0, 0, .69, 1.32, .68, .07, 'front', .01)
    [turn(-.5+.2*k, -.22, .13, [(0, 0), (.055, 0), (.055, .03), (.04, .05), (.034, .5), (.055, .53), (.055, .56), (0, .56)], 'white', 24) for k in range(6)]
    me = bpy.data.meshes.new('ped'); me.from_pydata([(-.66, -.34, .76), (.66, -.34, .76), (0, -.34, 1.02), (-.66, .34, .76), (.66, .34, .76), (0, .34, 1.02)], [], [(0, 1, 2), (3, 5, 4), (0, 2, 5, 3), (1, 4, 5, 2), (0, 3, 4, 1)]); obj(me, 'front', .012)
    with at(0, -.35, .85, rx=90): disc(0, 0, 0, .06, .02, 'yellow', 28, .004)
    box(0, -.1, .13, .16, .02, .34, 'black', .004); rod((0, 0, 1.0), (0, 0, 1.32), .01, 'steel'); box(.12, 0, 1.2, .22, .01, .12, 'white', .003)
def news():
    with at(0, .15, 0, rx=-12): 
        box(0, 0, 0, 1.16, .04, .98, 'white', .012); box(0, -.026, .8, .98, .012, .1, 'black', .006); box(-.26, -.026, .36, .46, .012, .36, 'dark', .006); [box(.25, -.026, .68-.075*k, .44-.08*(k%3 == 2), .01, .028, 'grey', .004) for k in range(5)]; [box(-.25+.5*(k%2), -.026, .26-.075*(k//2), .44, .01, .028, 'grey', .004) for k in range(6)]
    with at(-.2, -.35, .3, k=.72): satellite()
def laptop():
    box(0, 0, 0, 1.1, .74, .045, 'body', .015); box(0, .04, .044, .92, .32, .008, 'dark', .008); box(0, -.24, .044, .34, .18, .005, 'grey', .01)
    with at(0, .36, .04, rx=-18): box(0, 0, 0, 1.1, .03, .74, 'body', .015); box(0, -.018, .04, 1.02, .008, .66, 'black', .01); [box(-.26+.0*k, -.025, .52-.1*k, .34+.1*(k%2), .006, .03, 'grey', .004) for k in range(4)]
def form():
    with at(-.62, 0, 0): 
        window(1.24, 1.0, .11); [put(.1, .68-.17*k, .72-.12*(k%2), .09, 'front', .03, .012) for k in range(3)]; put(.1, .12, .3, .11, 'grey', .035, .03); [put(.94, .7-.17*k, .16, .06, 'body', .03, .012) for k in range(3)]
def train():
    with at(0, 0, 0, rz=-14):
        box(.3, 0, .13, 1.3, .5, .56, 'front', .09, 6)
        me = [(-.35, .13), (-.86, .15), (-.98, .22), (-.92, .34), (-.6, .58), (-.35, .69)]
        import bpy as B; v = [(x, s*(.25-(.06 if x < -.8 else .02 if x < -.5 else 0)), z) for s in (-1, 1) for x, z in me]; n = len(me); f = [tuple(range(n)), tuple(range(2*n-1, n-1, -1))]+[(i, i+n, (i+1)%n+n, (i+1)%n) for i in range(n)]
        m_ = B.data.meshes.new('nose'); m_.from_pydata(v, [], f); obj(m_, 'front', .05, seg=5)
        box(.36, -.252, .4, 1.1, .008, .15, 'black', .02); [rod((-1.3, s*.18, .02), (1.3, s*.18, .02), .014, 'steel') for s in (-1, 1)]; [box(-1.1+.24*k, 0, 0, .09, .6, .02, 'dark', .004) for k in range(10)]; [wheel(x, s*.2, .09) for x in (-.5, 0, .6) for s in (-1, 1)]
SMALL = [headset, news, ballot, flood, townhall, train]
