from PIL import Image, ImageDraw, ImageFilter
def soft(path, out, ell, shoulders):
    im = Image.open(path).convert('RGB'); W, H = im.size
    m = Image.new('L', (W, H), 0); d = ImageDraw.Draw(m)
    d.ellipse(ell, fill=255); d.polygon(shoulders, fill=255)
    m = m.filter(ImageFilter.GaussianBlur(18))
    bg = im.filter(ImageFilter.GaussianBlur(14))
    # gentle light wash so the background is calm and the face stands out
    bg = Image.blend(bg, Image.new('RGB', (W, H), (236, 240, 238)), 0.25)
    Image.composite(im, bg, m).save(out, quality=92)
soft('w2.jpg', 'w_soft.jpg', (25, -10, 450, 480), [(70,400),(460,400),(520,520),(0,520)])
soft('m_plain.jpg', 'm_soft.jpg', (95, 20, 390, 440), [(70,380),(410,380),(480,480),(0,480)])
