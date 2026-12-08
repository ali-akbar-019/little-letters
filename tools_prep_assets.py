import numpy as np, os
from PIL import Image, ImageFilter
from scipy import ndimage as ndi
RAW='raw'; OUT='little-letters/public/assets'
for d in ['backgrounds','characters','props','collectibles','ui']: os.makedirs(f'{OUT}/{d}',exist_ok=True)

def key(im, strip=True):
    a=np.asarray(im.convert('RGB')).astype(int)
    mx=a.max(2); mn=a.min(2)
    cand=((mx-mn)<16)&(mn>196)
    lab,n=ndi.label(cand)
    edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
    bg=np.isin(lab,list(edge))
    # also remove enclosed checker holes of large size
    sizes=ndi.sum(cand,lab,range(n+1))
    for i in range(1,n+1):
        if sizes[i]>40: bg|=(lab==i)
    bg=ndi.binary_opening(bg,iterations=1)|bg
    alpha=(~bg).astype(np.uint8)*255
    alpha=ndi.binary_opening(alpha>0,iterations=2)
    # grey checker squares hugging the object: strip light, colourless pixels near the outer edge
    dist=ndi.distance_transform_edt(alpha)
    near=dist<=16
    grey=((mx-mn)<14)&(mn>150)
    if strip: alpha=alpha&~(grey&near)
    alpha=ndi.binary_opening(alpha,iterations=2)
    alpha=ndi.binary_closing(alpha,iterations=2)
    holes=ndi.binary_fill_holes(alpha)&~alpha
    hl,hn=ndi.label(holes)
    if hn:
        hs=ndi.sum(holes,hl,range(1,hn+1))
        alpha=alpha|np.isin(hl,[i+1 for i,v in enumerate(hs) if v<700])
    # keep significant components only
    lab2,n2=ndi.label(alpha)
    if n2:
        s=ndi.sum(alpha,lab2,range(1,n2+1))
        keep=[i+1 for i,v in enumerate(s) if v>max(600,s.max()*0.01)]
        alpha=np.isin(lab2,keep)
    al=Image.fromarray((alpha*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.1))
    out=im.convert('RGBA'); out.putalpha(al); return out

def main_only(im, ratio=0.08):
    al=np.asarray(im.getchannel('A'))>20
    lab,n=ndi.label(ndi.binary_dilation(al,iterations=2))
    if n>1:
        sz=ndi.sum(al,lab,range(1,n+1)); keep=[i+1 for i,v in enumerate(sz) if v>=sz.max()*ratio]
        m=np.isin(lab,keep)&ndi.binary_dilation(al,iterations=1)
        a=np.asarray(im.getchannel('A')).copy(); a[~m]=0
        im=im.copy(); im.putalpha(Image.fromarray(a))
    return im

def trim(im,pad=8,maxd=512,ratio=0.08):
    im=main_only(im,ratio)
    bb=im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox()
    im=im.crop(bb); w,h=im.size
    c=Image.new('RGBA',(w+2*pad,h+2*pad),(0,0,0,0)); c.paste(im,(pad,pad))
    c.thumbnail((maxd,maxd),Image.LANCZOS); return c

def save(im,path,q=86): im.save(path,'WEBP',quality=q,method=6)

def smooth_single(im, r=9):
    a=np.asarray(im.getchannel('A'))>20
    y,x=np.ogrid[-r:r+1,-r:r+1]; disk=(x*x+y*y)<=r*r
    a=ndi.binary_opening(a,structure=disk)
    al=Image.fromarray((a*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0))
    out=im.copy(); out.putalpha(al); return out

# backgrounds
for src,dst,w in [('village-map','village-map',1800),('post-office-interior','post-office-interior',1600),('title-village','title-village',1600),
  ('town-square','town-square',1600),('bakery-exterior','bakery-exterior',1600),('bookshop-interior','bookshop-interior',1600),
  ('riverside','riverside',1600),('journal-paper-texture','journal-paper',900)]:
    im=Image.open(f'{RAW}/{src}.jpg').convert('RGB'); im.thumbnail((w,w),Image.LANCZOS)
    save(im,f'{OUT}/backgrounds/{dst}.webp',80)

# portraits 3x2
im=Image.open(f'{RAW}/villager-portraits-sheet.jpg'); W,H=im.size
names=['elias','marisol','wren','tobias','pip']
for i,nm in enumerate(names):
    r,c=divmod(i,3); cell=im.crop((c*W//3,r*H//2,(c+1)*W//3,(r+1)*H//2))
    save(trim(key(cell),8,480),f'{OUT}/characters/{nm}.webp',88)
# keepsakes 4x2
im=Image.open(f'{RAW}/keepsakes-sheet.jpg'); W,H=im.size
kn=['pressed-flower','brass-key','sea-shell','wooden-bird','old-postcard','marble','green-ribbon','winding-key']
for i,nm in enumerate(kn):
    r,c=divmod(i,4); cell=im.crop((c*W//4,r*H//2,(c+1)*W//4,(r+1)*H//2))
    save(trim(smooth_single(key(cell, strip=False)) if nm in ('marble','sea-shell') else key(cell),8,360,0.5 if nm in ('marble','sea-shell') else 0.08),f'{OUT}/collectibles/{nm}.webp',88)
# postmaster
save(trim(key(Image.open(f'{RAW}/postmaster-sprite.jpg')),8,640),f'{OUT}/characters/postmaster.webp',88)
# sheets -> component slices
def slices(src,prefix,folder,maxd=360):
    sheet=key(Image.open(f'{RAW}/{src}.jpg'), strip=False); al=np.asarray(sheet.getchannel('A'))>20
    dil=ndi.binary_dilation(al,iterations=14); lab,n=ndi.label(dil)
    objs=ndi.find_objects(lab); k=0
    boxes=[]
    for i,sl in enumerate(objs):
        area=((lab[sl]==i+1)&al[sl]).sum()
        if area<2500: continue
        boxes.append((sl[0].start//200,sl[1].start,sl))
    boxes.sort(key=lambda b:(b[0],b[1]))
    for _,_,sl in boxes:
        k+=1; crop=sheet.crop((sl[1].start,sl[0].start,sl[1].stop,sl[0].stop))
        save(trim(crop,8,maxd),f'{OUT}/{folder}/{prefix}-{k:02d}.webp',88)
    print(src,k)
slices('stationery-props','prop','props',420)
