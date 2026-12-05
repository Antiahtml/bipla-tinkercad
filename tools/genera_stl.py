"""Genera els STL de referencia del bipla amb les mateixes mesures de la guia.

Coordenades (mm): X = envergadura (esquerra -> dreta), Y = llargada
(morro a Y=0, cua a Y=165), Z = alcada. Executa:  python3 tools/genera_stl.py
"""
import math, struct, os

SEG = 48  # costats dels cilindres

def box(x0, y0, z0, dx, dy, dz):
    x1, y1, z1 = x0 + dx, y0 + dy, z0 + dz
    v = [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    f = [(0,2,1),(0,3,2),(4,5,6),(4,6,7),(0,1,5),(0,5,4),(1,2,6),(1,6,5),(2,3,7),(2,7,6),(3,0,4),(3,4,7)]
    return [(v[a],v[b],v[c]) for a,b,c in f]

def ellcyl(cx, cy, z0, rx, ry, h):
    t = []
    for i in range(SEG):
        a0, a1 = 2*math.pi*i/SEG, 2*math.pi*(i+1)/SEG
        p0 = (cx+rx*math.cos(a0), cy+ry*math.sin(a0)); p1 = (cx+rx*math.cos(a1), cy+ry*math.sin(a1))
        b0, b1, t0, t1 = (*p0,z0), (*p1,z0), (*p0,z0+h), (*p1,z0+h)
        t += [((cx,cy,z0), b1, b0), ((cx,cy,z0+h), t0, t1), (b0, b1, t1), (b0, t1, t0)]
    return t

def rbox(x0, y0, z0, dx, dy, dz, r):
    """Caixa amb les cantonades arrodonides (vista des de dalt), com el Radio de Tinkercad."""
    pts = []
    for cx, cy, a0 in [(x0+dx-r, y0+r, -90), (x0+dx-r, y0+dy-r, 0), (x0+r, y0+dy-r, 90), (x0+r, y0+r, 180)]:
        for k in range(9):
            a = math.radians(a0 + k*90/8); pts.append((cx + r*math.cos(a), cy + r*math.sin(a)))
    c = (x0+dx/2, y0+dy/2); t = []
    for i in range(len(pts)):
        p0, p1 = pts[i], pts[(i+1) % len(pts)]
        t += [((*c,z0), (*p1,z0), (*p0,z0)), ((*c,z0+dz), (*p0,z0+dz), (*p1,z0+dz)),
              ((*p0,z0), (*p1,z0), (*p1,z0+dz)), ((*p0,z0), (*p1,z0+dz), (*p0,z0+dz))]
    return t

def sqtube(cx, cy, z0, a, b, h):
    """Tub quadrat: costat exterior a, forat quadrat b."""
    o, i = a/2, b/2
    return (box(cx-o, cy-o, z0, a, o-i, h) + box(cx-o, cy+i, z0, a, o-i, h) +
            box(cx-o, cy-i, z0, o-i, b, h) + box(cx+i, cy-i, z0, o-i, b, h))

def tube(cx, cy, z0, ro, ri, h):
    t = []
    for i in range(SEG):
        a0, a1 = 2*math.pi*i/SEG, 2*math.pi*(i+1)/SEG
        o0=(cx+ro*math.cos(a0),cy+ro*math.sin(a0)); o1=(cx+ro*math.cos(a1),cy+ro*math.sin(a1))
        i0=(cx+ri*math.cos(a0),cy+ri*math.sin(a0)); i1=(cx+ri*math.cos(a1),cy+ri*math.sin(a1))
        B=lambda p:(*p,z0); T=lambda p:(*p,z0+h)
        t += [(B(o0),B(i1),B(o1)),(B(o0),B(i0),B(i1)),(T(o0),T(o1),T(i1)),(T(o0),T(i1),T(i0)),
              (B(o0),B(o1),T(o1)),(B(o0),T(o1),T(o0)),(B(i0),T(i1),B(i1)),(B(i0),T(i0),T(i1))]
    return t

# ---- Mesures (les mateixes que a la guia) ----
SPAN, CHORD, T = 180, 36, 0.6
WING_Y = 60                      # vora d'atac de l'ala, mesurada des de la punta del morro
SOCK = [(30, WING_Y+9), (150, WING_Y+9), (30, WING_Y+27), (150, WING_Y+27)]  # centres (X des de l'esquerra)

def peca1():
    t = []
    t += box(0, WING_Y, 0, SPAN, CHORD, T)                 # ala inferior 180 x 36 x 0,6
    t += box(88, 20, 0, 4, 145, 3)                         # fuselatge 4 x 145 x 3
    t += rbox(80, 0, 0, 20, 40, 8, 3)                      # morro 20 x 40 x 8, Radio 3
    t += box(45, 140, 0, 90, 25, T)                        # estabilitzador 90 x 25 x 0,6
    t += box(45, 140, 0, 1, 25, 25)                        # deriva esquerra 1 x 25 x 25
    t += box(134, 140, 0, 1, 25, 25)                       # deriva dreta
    for x, y in SOCK:
        t += sqtube(x, y, 0, 8, 4.4, 4)                    # encaix: cub 8 x 8 x 4 amb forat 4,4 x 4,4
    return t

def peca2():
    t = box(0, 0, 0, SPAN, CHORD, T)                       # ala superior
    for x, y in SOCK:
        t += box(x-2, y-WING_Y-2, 0, 4, 4, 22)             # montant: cub 4 x 4 x 22
    return t

def write(path, tris):
    with open(path, 'wb') as f:
        f.write(b'Bipla Tinkercad - model de referencia'.ljust(80, b' '))
        f.write(struct.pack('<I', len(tris)))
        for a, b, c in tris:
            ux,uy,uz = b[0]-a[0],b[1]-a[1],b[2]-a[2]; vx,vy,vz = c[0]-a[0],c[1]-a[1],c[2]-a[2]
            n = (uy*vz-uz*vy, uz*vx-ux*vz, ux*vy-uy*vx); l = math.sqrt(sum(k*k for k in n)) or 1
            f.write(struct.pack('<12fH', *(k/l for k in n), *a, *b, *c, 0))

if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'models')
    write(os.path.join(out, 'bipla-peca1-cos.stl'), peca1())
    write(os.path.join(out, 'bipla-peca2-ala-superior.stl'), peca2())
    print('STL generats a', os.path.normpath(out))
