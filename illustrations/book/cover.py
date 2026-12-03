"""Original exploded axonometric FC-BGA reading guide; schematic drawing units."""
from pathlib import Path
from html import escape
out=['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 580 350" role="img"><title>Exploded FC-BGA: die, substrate, BGA, PCB</title><defs><pattern id="mesh" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.9" fill="#4c6a72"/></pattern></defs><rect width="580" height="350" fill="url(#mesh)"/>']
def pt(x,y,z):return (255+x*1.05-y*.88,282+x*.28+y*.37-z)
def poly(points,c,border='#9cb7b8'):
 out.append('<polygon points="'+' '.join('%.2f,%.2f'%p for p in points)+f'" fill="{c}" stroke="{border}" stroke-width=".8"/>')
def block(w,d,z,h,colors):
 a,b=w/2,d/2
 for pts,c in [([(-a,b,z),(a,b,z),(a,b,z+h),(-a,b,z+h)],colors[1]), ([(a,b,z),(a,-b,z),(a,-b,z+h),(a,b,z+h)],colors[2]),([(-a,-b,z+h),(a,-b,z+h),(a,b,z+h),(-a,b,z+h)],colors[0])]:poly([pt(*p) for p in pts],c)
def trace(points,c,w=1):
 out.append('<polyline points="'+' '.join('%.2f,%.2f'%p for p in points)+f'" fill="none" stroke="{c}" stroke-width="{w}"/>')
def dot(x,y,z,r,c):
 a,b=pt(x,y,z);out.append(f'<ellipse cx="{a}" cy="{b}" rx="{r}" ry="{r*.66}" fill="{c}"/>')
def legend(x,y,t,dx,dy):
 trace([(x,y),(dx-13,dy-4),(dx-3,dy-4)],'#9bbac1')
 out.append(f'<text x="{dx}" y="{dy}" font-size="13" fill="#e1eeec" font-family="DejaVu Sans,sans-serif">{escape(t)}</text>')
block(224,144,8,11,['#547e70','#2d5149','#39594e'])
for x in range(-72,73,18):
 for y in range(-45,46,18):dot(x,y,20,2.8,'#ddab68')
for i in range(8):
 y=-51+i*14
 trace([pt(-107,y,20),pt(-93,y,20),pt(-83,y+6,20),pt(-73,y+6,20)],'#d2a764',1.2)
for x in range(-64,65,16):
 for y in range(-39,40,13):
  dot(x,y,62,4.3,'#acb9c4')
block(174,108,104,9,['#87a88f','#59745e','#69876f'])
block(174,108,113,2,['#c38c48']*3)
block(174,108,115,6,['#8eb19a','#698a76','#577562'])
for i in range(14):
 x=-70+i*10
 trace([pt(x,-48,122),pt(x,-37,122),pt(x*.65,-24,122),pt(x*.65,-9,122)],'#eed19b',1.1)
 for y in (16,33):dot(x,y,122,1.7,'#e9c384')
for x in range(-42,43,12):
 for y in range(-24,25,12):dot(x,y,158,2.7,'#c9b0a0')
block(100,67,184,12,['#759ab5','#456783','#517aa6'])
for x in range(-43,40,14):
 for y in range(-27,24,12):
  poly([pt(a,b,196.4)for a,b in [(x,y),(x+11,y),(x+11,y+9),(x,y+9)]],'#61879f','#adc4ca')
for x,y in [(-87,53),(87,53),(87,-53)]:
 trace([pt(x,y,83),pt(x,y,99)],'#64848b')
for z,t,dx,dy in [(195,'Silicon die',423,81),(157,'Flip-chip bump',423,120),(115,'Package substrate',423,164),(62,'BGA',423,221),(15,'PCB',423,271)]:
 a,b=pt(65,0,z);legend(a,b,t,dx,dy)
out.append('<text x="20" y="333" fill="#a9c0c3" font-size="10" font-family="monospace">BK00  /  EXPLODED VIEW  /  NOT TO SCALE</text></svg>')
Path(__file__).with_name('BK00.svg').write_text(''.join(out))
