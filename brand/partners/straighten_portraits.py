import math
from PIL import Image, ImageDraw
def portrait(path, l, r, out, shift=0, size=520, frac=4.6, eye_y=.42):
    src = Image.open(path).convert('RGB')
    cx, cy = (l[0]+r[0])/2, (l[1]+r[1])/2
    ang = math.degrees(math.atan2(r[1]-l[1], r[0]-l[0])); ed = math.hypot(r[0]-l[0], r[1]-l[1])
    big = src.resize((src.width*3, src.height*3), Image.BICUBIC)
    rot = big.rotate(ang, center=(cx*3, cy*3), resample=Image.BICUBIC)
    S = ed*frac*3; ox = cx*3 + shift*ed*3
    c = rot.crop((int(ox-S/2), int(cy*3-S*eye_y), int(ox+S/2), int(cy*3+S*(1-eye_y)))).resize((size,size), Image.LANCZOS)
    c.save(out, quality=90); return c
S1 = '/mnt/user-data/uploads/0c3ba9d9-image.jpg'
a = portrait(S1, (361,465), (395,483.6), 'w2.jpg', shift=-0.15, frac=4.4)
b = portrait(S1, (494,384), (545,384), 'm2.jpg', frac=4.2, eye_y=.40)
o = Image.new('RGB', (1060, 520), 'white')
for k, im in enumerate([a, b]):
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse((0,0,520,520), fill=255); o.paste(im, (k*540, 0), m)
o.save('both2.png')
