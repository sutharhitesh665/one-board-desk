import numpy as np,cv2,math
O='/home/claude/shop/tx/';R=np.random.default_rng(4);A='/home/claude/assets/'
def sv(n,i,q=80): cv2.imwrite(O+n+'.webp',np.clip(i,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,q])
def noise(h,w,ax,ay,b=1.0):   # tileable coloured noise; ax/ay stretch along x and y
    f=np.fft.rfft2(R.standard_normal((h,w)));y=np.fft.fftfreq(h)[:,None]*h/ay;x=np.fft.rfftfreq(w)[None]*w/ax
    r=np.sqrt(x*x+y*y);r[0,0]=1e9;n=np.fft.irfft2(f/(1+r)**(1+b),s=(h,w));return ((n-n.mean())/n.std()).astype(np.float32)
def nrm(h,k):
    dx=np.roll(h,-1,1)-np.roll(h,1,1);dy=np.roll(h,-1,0)-np.roll(h,1,0);n=np.dstack([-dx*k,dy*k,np.ones_like(h)]);n/=np.linalg.norm(n,axis=2,keepdims=True);return (n[...,::-1]*.5+.5)*255
hexc=lambda s:np.array([int(s[i:i+2],16) for i in(5,3,1)],np.float32)
def mix(a,b,t): t=np.clip(t,0,1)[...,None];return a*(1-t)+b*t
def blur(i,sg):
    f=np.fft.rfft2(i,axes=(0,1));h,w=i.shape[:2];e=np.exp(-2*(np.pi*sg)**2*(np.fft.fftfreq(h)[:,None]**2+np.fft.rfftfreq(w)[None]**2));return np.fft.irfft2(f*e,s=(h,w),axes=(0,1)).astype(np.float32)
# floor: oak planks, eight rows, tileable
h=w=1024;rows=8;ph=h//rows;fl=np.zeros((h,w,3),np.float32);hm=np.ones((h,w),np.float32)
for r_ in range(rows):
    off=int(R.integers(0,w));cut=[off,(off+int(w*R.uniform(.42,.58)))%w];L=[];g1=noise(ph*2,w,3,46,.55)[:ph];wv=noise(ph*2,w,2,2,1.3)[:ph];v=np.linspace(0,1,ph)[:,None]*np.ones((1,w));po=noise(ph*2,w,16,120,.1)[:ph]
    for k in range(2):
        a,b=cut[k],cut[1-k];m=np.zeros(w,bool);xs=(np.arange(w));m=(xs-a)%w<(b-a)%w;tone=R.uniform(-.16,.16);ph0=R.uniform(0,9);ring=(.5+.5*np.sin(2*np.pi*(v*R.uniform(1.6,3)+ph0+wv*.42)))**2.2
        t=.40+tone+.17*g1+.20*ring;c=mix(hexc('#c69a6b'),hexc('#7d5433'),t)*(1-.16*np.clip(po-1.2,0,1))[...,None];fl[r_*ph:(r_+1)*ph][:,m]=c[:,m]
        for d in(-1,0,1): hm[r_*ph:(r_+1)*ph,(a+d)%w]=.25
    hm[r_*ph:r_*ph+2]=.25
fl*=(.35+.65*blur(hm,.8))[...,None];sv('floor',fl,80);sv('floor_n',nrm(blur(hm,1)+.012*noise(h,w,3,60,.4),1.6)[::2,::2],70)
# walnut: grain runs along x
h,w=512,1024;v=np.linspace(0,1,h,endpoint=False)[:,None]*np.ones((1,w));wp=noise(h,w,2,3,1.4);fine=noise(h,w,3,90,.5);pore=noise(h,w,14,300,.1)
ring=.5+.5*np.sin(2*np.pi*(v*9+wp*.55));ring=ring**1.6;t=.34*ring+.2*fine+.32+.045*noise(h,w,2,2,1)
i=mix(hexc('#3d2318'),hexc('#8b5c40'),t);i*=(1-.30*np.clip(pore-1.05,0,1))[...,None];sv('walnut',i,82)
# linen weave, grey, to be tinted
n=512;y,x=np.mgrid[0:n,0:n].astype(np.float32);p=2*np.pi*64/n;a=np.abs(np.sin(x*p/2+.25*noise(n,n,2,30)*1));b=np.abs(np.sin(y*p/2+.25*noise(n,n,30,2)));ck=((np.floor(x*64/n)+np.floor(y*64/n))%2);H=np.where(ck>0,a*.75+b*.25,b*.75+a*.25)*(1+.16*noise(n,n,4,60,.4))
H=blur(H,.7);g=176+62*(H-H.mean())/H.std()*.42+5*noise(n,n,4,4,.6);sv('linen',np.dstack([g,g,g]),70);sv('linen_n',nrm(H,1.1),65)
# plaster
P=noise(n,n,18,18,.35)+.5*noise(n,n,3,3,1);sv('plaster_n',nrm(blur(P,1),.55),70);g=244+4*noise(n,n,3,3,1.2);sv('plaster',np.dstack([g,g,g]),70)
# rug: my own banded diamond pattern, with fringe
W,HH=1200,800;r=np.zeros((HH,W,3),np.float32);C={k:hexc(v) for k,v in dict(sand='#cdb692',rust='#a9502f',teal='#3f6a72',navy='#2f4256',cream='#e6d9bf',gold='#c9963f').items()};r[:]=C['sand'];S=8
X,Y=np.meshgrid(np.arange(W)//S,np.arange(HH)//S);NX,NY=W//S,HH//S;ex=np.minimum(X-4,NX-5-X);ey=np.minimum(Y,NY-1-Y);e=np.minimum(ex,ey)
def put(m,k): r[m]=C[k]
put((e>=0)&(e<2),'navy');put((e>=2)&(e<4),'cream');b=(e>=4)&(e<15);put(b,'rust')
along=np.where(ey<=ex,X,Y+3);d=np.where(b,np.abs((along%14)-7)+np.abs(e-9.5),99);put(b&(d<6.2),'cream');put(b&(d<4.8),'teal');put(b&(d<2.6),'gold');put(b&(d<1.2),'rust');put((e>=15)&(e<16),'cream');put((e>=16)&(e<18),'teal');put((e>=18)&(e<19),'cream')
f=(e>=19);fx=np.abs(((X-NX//2)%40)-20);fy=np.abs(Y-NY//2);D=fx+fy*1.0;m=f&(D<17)
put(m,'cream');put(f&(D<15.5),'rust');put(f&(D<11.5),'sand');put(f&(D<9.5),'teal');put(f&(D<5.5),'cream');put(f&(D<3),'gold')
wv=1+.05*np.sin(np.arange(HH)*2*np.pi/4)[:,None]+.045*noise(HH,W,6,120,.2)+.05*noise(HH,W,3,3,.8);r*=wv[...,None]
al=np.zeros((HH,W),np.float32);al[:,4*S:W-4*S]=255
for yy in range(3,HH-3,6):
    for s in(0,1):
        L=R.integers(20,31);x0=4*S;xs=(x0-L,x0) if s==0 else (W-x0,W-x0+L);dy=int(R.integers(-3,4));cv2.line(al,(xs[0],yy+(dy if s==0 else 0)),(xs[1],yy+(0 if s==0 else dy)),255,2,cv2.LINE_AA)
r[:, :4*S]=C['cream']*.95;r[:,W-4*S:]=C['cream']*.95;sv('rug',np.dstack([r,al]),80)
# artwork: my own layered hills over water at dusk
W,HH=900,600;y=np.linspace(0,1,HH)[:,None]*np.ones((1,W));i=mix(hexc('#f3d9b1'),hexc('#e59a62'),y*1.9);xx,yy=np.meshgrid(np.arange(W),np.arange(HH));sun=np.hypot(xx-620,yy-170);i=mix(i,hexc('#d9603b'),1/(1+np.exp((sun-52)/1.2)))
for k,(b,amp,col,sd) in enumerate(((.47,.06,'#c98a72',3),(.56,.08,'#8f8c8a',5),(.66,.07,'#567a80',8),(.77,.06,'#2f5662',13),(.89,.05,'#1f3b47',21))):
    q=np.random.default_rng(sd);u=np.linspace(0,1,W);l=b+sum(amp/(j+1)*np.sin(2*np.pi*(u*(j+1)*q.uniform(.6,1.2)+q.uniform(0,1))) for j in range(4))*.6;mm=1/(1+np.exp((l[None]*HH-yy)/1.0*1.0));i=mix(i,hexc(col)*(1+.10*(1-y))[...,None],mm)
i*=(1+.025*noise(HH,W,40,40,.2))[...,None];sv('art',i,82)
# garden through the window, out of focus
W,HH=768,768;y=np.linspace(0,1,HH)[:,None]*np.ones((1,W));i=mix(hexc('#a9d0ea'),hexc('#eef4ee'),y*1.7);xx,yy=np.meshgrid(np.arange(W),np.arange(HH))
for _ in range(9): cv2.ellipse(i,(int(R.uniform(0,W)),int(R.uniform(40,240))),(int(R.uniform(60,130)),int(R.uniform(14,34))),0,0,360,(252,250,248),-1)
i=cv2.GaussianBlur(i,(0,0),20);gc=[hexc(k) for k in('#3f6b34','#5d8a42','#7fa954','#9cc06a','#2f5530')]
for tx,ty,s in((120,300,150),(330,360,95),(560,280,170),(730,370,110),(430,410,70)):
    cv2.rectangle(i,(tx-9,ty),(tx+9,600),(58,74,92),-1)
    for _ in range(150): a_=R.uniform(0,6.3);q=s*math.sqrt(R.uniform(0,1));cv2.circle(i,(int(tx+q*math.cos(a_)*.85),int(ty+q*math.sin(a_))),int(R.uniform(10,26)),tuple(float(z) for z in gc[R.integers(0,5)]*R.uniform(.85,1.15)),-1,cv2.LINE_AA)
for _ in range(2200): Yp=R.uniform(480,768);cv2.circle(i,(int(R.uniform(0,W)),int(Yp)),int(R.uniform(5,16)),tuple(float(z) for z in gc[R.integers(1,4)]*R.uniform(.95,1.2)),-1,cv2.LINE_AA)
for _ in range(70): cv2.circle(i,(int(R.uniform(0,W)),int(R.uniform(530,760))),int(R.uniform(4,9)),tuple(float(z) for z in hexc(['#f6f2e8','#f2c14e','#e58aa0'][R.integers(0,3)])),-1,cv2.LINE_AA)
i=cv2.GaussianBlur(i,(0,0),6.5);i=i*.86+hexc('#fff8e8')*.18;sv('garden',i,78)
# snake plant leaf
W,HH=128,512;xx,yy=np.meshgrid(np.linspace(-1,1,W),np.linspace(0,1,HH));bd=np.sin(yy*75+1.1*noise(HH,W,1.2,3,2)+2.5*xx*xx);i=mix(hexc('#2f5236'),hexc('#7f9f6b'),.5+.42*bd);i=mix(i,hexc('#d8c96f'),1/(1+np.exp(-(np.abs(xx)-.80)*40)));sv('snake',i,78)
# light through a paned window: soft panes, with a leafy edge
n=512;g=np.zeros((n,n),np.float32)
for cx in(70,176,300,406):
    for cy in(60,190,320): cv2.rectangle(g,(cx,cy),(cx+88,cy+112),1.0,-1)
lf=noise(n,n,7,7,.8);g*=np.clip(1.15-.5*np.clip(lf-.25,0,1.6),0,1);g=cv2.GaussianBlur(g,(0,0),9);v=(.30+.70*g)*255;v=np.dstack([v*.93,v*.97,v]);sv('gobo',v,80)
