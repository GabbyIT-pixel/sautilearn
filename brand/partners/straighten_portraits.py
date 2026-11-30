import math
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
src = Image.open('/mnt/user-data/uploads/f37eb569-image.png').convert('RGB')
def portrait(l, r, out, size=480, frac=4.6, eye_y=.42):
    cx, cy = (l[0]+r[0])/2, (l[1]+r[1])/2
    ang = math.degrees(math.atan2(r[1]-l[1], r[0]-l[0]))
    ed = math.hypot(r[0]-l[0], r[1]-l[1])
    big = src.resize((src.width*4, src.height*4), Image.LANCZOS)
    rot = big.rotate(ang, center=(cx*4, cy*4), resample=Image.BICUBIC)
    S = ed*frac*4
    box = (cx*4 - S/2, cy*4 - S*eye_y, cx*4 + S/2, cy*4 + S*(1-eye_y))
    c = rot.crop(tuple(int(v) for v in box)).resize((size, size), Image.LANCZOS)
    c = c.filter(ImageFilter.UnsharpMask(radius=2, percent=50, threshold=2))
    c = ImageEnhance.Contrast(c).enhance(1.04)
    c.save(out, quality=85); return c
a = portrait((188.3,300),(214.2,288.7),'f_s.jpg')
b = portrait((273.3,222),(305,224.7),'m_s.jpg')
for name, im in (('f_g.png', a), ('m_g.png', b)):
    g = im.copy(); d = ImageDraw.Draw(g)
    for k in range(0, 480, 40): d.line([(k,0),(k,480)], fill=(255,255,0)); d.line([(0,k),(480,k)], fill=(255,255,0))
    g.save(name)
o = Image.new('RGB', (970, 480), 'white')
for k, im in enumerate([a, b]):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse((0,0,480,480), fill=255); o.paste(im, (k*490, 0), m)
o.save('both.png')
