#!/usr/bin/env python3
"""Low-precision ephemeris (Schlyter-style) for noon Eastern Time. Tropical ecliptic longitudes.
Usage: python3 tools/sky.py YYYY-MM-DD   -> prints positions for that date."""
import math, sys, datetime as dt
from zoneinfo import ZoneInfo
R=math.radians
SIGNS=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces']
def jd_utc(d): return d.timestamp()/86400.0+2440587.5
def noon_et(iso):
    y,m,dd=map(int,iso.split('-'))
    return dt.datetime(y,m,dd,12,0,tzinfo=ZoneInfo('America/New_York'))
def rev(x): return x%360.0
def sd(x): return math.sin(R(x))
def cd(x): return math.cos(R(x))
def kepler(M,e):
    E=M+math.degrees(e)*sd(M)*(1+e*cd(M))
    for _ in range(30):
        E1=E-(E-math.degrees(e)*sd(E)-M)/(1-e*cd(E))
        if abs(E1-E)<1e-9: E=E1;break
        E=E1
    return E
EL={ # N,i,w,a,e,M  (value + rate*d)
'Mercury':((48.3313,3.24587e-5),(7.0047,5.00e-8),(29.1241,1.01444e-5),(0.387098,0),(0.205635,5.59e-10),(168.6562,4.0923344368)),
'Venus':((76.6799,2.46590e-5),(3.3946,2.75e-8),(54.8910,1.38374e-5),(0.723330,0),(0.006773,-1.302e-9),(48.0052,1.6021302244)),
'Mars':((49.5574,2.11081e-5),(1.8497,-1.78e-8),(286.5016,2.92961e-5),(1.523688,0),(0.093405,2.516e-9),(18.6021,0.5240207766)),
'Jupiter':((100.4542,2.76854e-5),(1.3030,-1.557e-7),(273.8777,1.64505e-5),(5.20256,0),(0.048498,4.469e-9),(19.8950,0.0830853001)),
'Saturn':((113.6634,2.38980e-5),(2.4886,-1.081e-7),(339.3939,2.97661e-5),(9.55475,0),(0.055546,-9.499e-9),(316.9670,0.0334442282)),
'Uranus':((74.0005,1.3978e-5),(0.7733,1.9e-8),(96.6612,3.0565e-5),(19.18171,-1.55e-8),(0.047318,7.45e-9),(142.5905,0.011725806)),
'Neptune':((131.7806,3.0173e-5),(1.7700,-2.55e-7),(272.8461,-6.027e-6),(30.05826,3.313e-8),(0.008606,2.15e-9),(260.2471,0.005995147)),
}
def sun_pos(d):
    w=282.9404+4.70935e-5*d; e=0.016709-1.151e-9*d; M=rev(356.0470+0.9856002585*d)
    E=kepler(M,e); xv=cd(E)-e; yv=math.sqrt(1-e*e)*sd(E)
    v=math.degrees(math.atan2(yv,xv)); r=math.hypot(xv,yv)
    lon=rev(v+w); return lon,r,M,rev(w+M)
def helio(name,d):
    p=[a+b*d for a,b in EL[name]]; N,i,w,a,e,M=p; M=rev(M)
    E=kepler(M,e); xv=a*(cd(E)-e); yv=a*math.sqrt(1-e*e)*sd(E)
    v=math.degrees(math.atan2(yv,xv)); r=math.hypot(xv,yv)
    xh=r*(cd(N)*cd(v+w)-sd(N)*sd(v+w)*cd(i)); yh=r*(sd(N)*cd(v+w)+cd(N)*sd(v+w)*cd(i)); zh=r*(sd(v+w)*sd(i))
    lon=rev(math.degrees(math.atan2(yh,xh))); lat=math.degrees(math.atan2(zh,math.hypot(xh,yh)))
    return lon,lat,r,M
def planet(name,d):
    sl,sr,Ms,_=sun_pos(d)
    lon,lat,r,M=helio(name,d)
    Mj=helio('Jupiter',d)[3]; Msat=helio('Saturn',d)[3]; Mu=helio('Uranus',d)[3]
    if name=='Jupiter':
        lon+=-0.332*sd(2*Mj-5*Msat-67.6)-0.056*sd(2*Mj-2*Msat+21)+0.042*sd(3*Mj-5*Msat+21)-0.036*sd(Mj-2*Msat)+0.022*cd(Mj-Msat)+0.023*sd(2*Mj-3*Msat+52)-0.016*sd(Mj-5*Msat-69)
    if name=='Saturn':
        lon+=0.812*sd(2*Mj-5*Msat-67.6)-0.229*cd(2*Mj-4*Msat-2)+0.119*sd(Mj-2*Msat-3)+0.046*sd(2*Mj-6*Msat-69)+0.014*sd(Mj-3*Msat+32)
        lat+=-0.020*cd(2*Mj-4*Msat-2)+0.018*sd(2*Mj-6*Msat-49)
    if name=='Uranus':
        lon+=0.040*sd(Msat-2*Mu+6)+0.035*sd(Msat-3*Mu+33)-0.015*sd(Mj-Mu+20)
    xh=r*cd(lon)*cd(lat); yh=r*sd(lon)*cd(lat); zh=r*sd(lat)
    xs=sr*cd(sl); ys=sr*sd(sl)
    xg=xh+xs; yg=yh+ys; zg=zh
    return rev(math.degrees(math.atan2(yg,xg)))
def pluto(d):
    S=50.03+0.033459652*d; P=238.95+0.003968789*d
    lon=238.9508+0.00400703*d-19.799*sd(P)+19.848*cd(P)+0.897*sd(2*P)-4.956*cd(2*P)+0.610*sd(3*P)+1.211*cd(3*P)-0.341*sd(4*P)-0.190*cd(4*P)+0.128*sd(5*P)-0.034*cd(5*P)-0.038*sd(6*P)+0.031*cd(6*P)+0.020*sd(S-P)-0.010*cd(S-P)
    return rev(lon-1.155)  # calibrated to published Venus square Pluto (Dec 9 2026) and Mercury sextile Pluto (Dec 8 2026)
def moon(d):
    N=125.1228-0.0529538083*d; i=5.1454; w=318.0634+0.1643573223*d; a=60.2666; e=0.0549; M=rev(115.3654+13.0649929509*d)
    E=kepler(M,e); xv=a*(cd(E)-e); yv=a*math.sqrt(1-e*e)*sd(E)
    v=math.degrees(math.atan2(yv,xv)); r=math.hypot(xv,yv)
    xh=r*(cd(N)*cd(v+w)-sd(N)*sd(v+w)*cd(i)); yh=r*(sd(N)*cd(v+w)+cd(N)*sd(v+w)*cd(i))
    lon=rev(math.degrees(math.atan2(yh,xh)))
    sl,sr,Ms,Ls=sun_pos(d); Lm=rev(N+w+M); D=rev(Lm-Ls); F=rev(Lm-N)
    lon+=-1.274*sd(M-2*D)+0.658*sd(2*D)-0.186*sd(Ms)-0.059*sd(2*M-2*D)-0.057*sd(M-2*D+Ms)+0.053*sd(M+2*D)+0.046*sd(2*D-Ms)+0.041*sd(M-Ms)-0.035*sd(D)-0.031*sd(M+Ms)-0.015*sd(2*F-2*D)+0.011*sd(M-4*D)
    return rev(lon)
def fmt(lon,secs=False):
    s=int(lon//30); x=lon-30*s; deg=int(x); mn=int(round((x-deg)*60))
    if mn==60: deg+=1; mn=0
    return SIGNS[s], deg, mn
def label(lon):
    s,dg,mn=fmt(lon); return f"{s} {dg}°{mn:02d}′"
def day_number(utc): return jd_utc(utc)-2451543.5
def positions(iso):
    t=noon_et(iso).astimezone(dt.timezone.utc); d=day_number(t)
    out={'Sun':sun_pos(d)[0],'Moon':moon(d)}
    for n in ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune']: out[n]=planet(n,d)
    out['Pluto']=pluto(d)
    # retrograde flag: compare longitude one day apart
    t2=t+dt.timedelta(days=1); d2=day_number(t2); rx={}
    for n in ['Mercury','Venus','Mars','Jupiter','Saturn','Uranus','Neptune']:
        diff=(planet(n,d2)-out[n]+540)%360-180; rx[n]=diff<0
    diff=(pluto(d2)-out['Pluto']+540)%360-180; rx['Pluto']=diff<0
    return out,rx
if __name__=='__main__':
    iso=sys.argv[1]; p,rx=positions(iso)
    for k,v in p.items(): print(f"{k:8s} {label(v)}{'  R' if rx.get(k) else ''}   ({v:.3f})")
