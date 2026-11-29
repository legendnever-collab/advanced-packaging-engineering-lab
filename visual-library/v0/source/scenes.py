"""Engineering geometry in drawing units. Each scene uses the same section plane."""
import math,html
P=dict(si='#517AA6',glass='#A7D5E1',cu='#C38C48',diel='#8EB19A',solder='#A4ABB4',pr='#A897C9',core='#7D8D61',cer='#DED0B4',bar='#737E8A',gold='#D9B84C',uf='#D2B49C',mask='#397B67',crack='#C65353',void='#374151',laser='#DC5656')
class Drawing:
 def __init__(self,id): self.id=id;self.g=[];self.keys=[];self.materials=set()
 def shape(self,m,node):
  if m in P:self.materials.add(m)
  self.g.append(f'<g id="{self.id}-g{len(self.g)+1}" data-material="{m}" fill="{P.get(m,m)}" stroke="#344b52" stroke-width="1">{node}</g>')
 def r(self,x,y,w,h,m):self.shape(m,f'<rect x="{x}" y="{y}" width="{w}" height="{h}"/>')
 def e(self,x,y,w,h,m):self.shape(m,f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="{h}"/>')
 def p(self,pts,m):self.shape(m,'<polygon points="'+' '.join(f'{x},{y}' for x,y in pts)+'"/>')
 def line(self,pts,m,w=2,dash='none'):self.shape(m,'<polyline points="'+' '.join(f'{x},{y}' for x,y in pts)+f'" fill="none" stroke="{P.get(m,m)}" stroke-width="{w}" stroke-dasharray="{dash}"/>')
 def tag(self,*items):self.keys.extend(items)
 def arrow(self,x,y,X,Y,k):
  c,d={'heat':('#a45116','2 3'),'stress':('#824984','7 3'),'flow':('#227c76','none'),'crack':(P['crack'],'4 2'),'current':('#285e9b','none')}[k]
  self.line([(x,y),(X,Y)],c,2,d);a=math.atan2(Y-y,X-x)
  self.p([(X,Y)]+[(X-8*math.cos(a+t),Y-8*math.sin(a+t)) for t in [-.45,.45]],c)
 def body(self):
  v=''.join(self.g)+'<g class="annotations">'
  for up in [True,False]:
   keys=sorted([(j,x,y,t) for j,(x,y,t) in enumerate(self.keys,1) if (y<147)==up],key=lambda z:z[1])
   last=0
   for i,(j,x,y,t) in enumerate(keys):
    X=min(max(x,last+20),326-20*(len(keys)-i-1));last=X;Y=51 if up else 221
    v+=f'<path d="M{X} {Y}L{x} {y}" stroke="#576c70" stroke-width="1" fill="none"/><circle cx="{x}" cy="{y}" r="2" fill="#263c40"/>'
    for a,b in [(X,Y),(355,50+j*20)]:v+=f'<circle cx="{a}" cy="{b}" r="7" fill="white" stroke="#53686b"/><text x="{a}" y="{b+3}" font-size="9" text-anchor="middle">{j}</text>'
    v+=f'<text x="368" y="{54+j*20}" font-size="12">{html.escape(t)}</text>'
  return v+'</g>'
def slab(s,y,h,m):s.r(24,y,296,h,m)
def gap(s,y,h,a,b,m):
 for k in [-1,1]:
  x=24 if k<0 else 320
  s.p([(x,y),(170+k*a,y),(170+k*b,y+h),(x,y+h)],m)
def wall(s,y,h,a,b,t,m):
 for k in [-1,1]:s.p([(170+k*a,y),(170+k*b,y+h),(170+k*(b-t),y+h),(170+k*(a-t),y)],m)
def beam(s,y):s.p([(155,60),(185,60),(172,y),(168,y)],'laser')
def micro(s,x,y):s.p([(x-10,y),(x+10,y),(x+7,y+24),(x-7,y+24)],'cu')
def arch(s,id,i):
 if id=='A001':
  for y,h,m in [(94,28,'diel'),(122,46,'core'),(168,24,'diel')]:slab(s,y,h,m)
  for x,y,w in [(45,90,80),(53,120,161),(162,165,68),(41,191,90),(228,90,72),(237,120,62)]:s.r(x,y,w,5,'cu')
  s.r(68,90,22,106,'cu');s.r(74,89,10,108,'white');s.r(177,123,13,44,'cu');micro(s,260,94);s.r(253,118,14,5,'cu')
  for x,w in [(24,33),(104,119),(280,40)]:s.r(x,86,w,5,'mask')
  s.tag((79,143,'PTH barrel'),(260,106,'Blind via'),(183,145,'Buried via'),(147,108,'Prepreg'),(112,147,'Core'),(125,88,'Solder mask'),(283,92,'Copper trace'))
 elif id=='A002':
  slab(s,153,38,'core');s.r(46,149,220,5,'cu')
  for j in range(i+1):
   y=125-24*j;slab(s,y,24,'diel');micro(s,90,y);micro(s,178+31*j,y)
  for j in range(i+1):
   y=125-24*j;s.r(66,y-3,48,5,'cu');s.r(158+31*j,y-3,64,5,'cu')
  s.tag((90,136,'Filled microvia'),(185,151,'Landing pad'),(264,174,'Core'))
  if i:s.tag((90,113,'Stacked via'),(209,113,'Staggered via'))
 else:
  inter=id in ['A004','A005'];si=id=='A004';g=id in ['A005','A006'];y=102 if inter else 123
  slab(s,y,35,'glass' if g else 'si' if si else 'core')
  for x in [90,230]:
   if si:s.r(x-9,y,18,35,'diel')
   s.r(x-6,y,12,35,'cu')
  for a in [y-13,y+35]:
   slab(s,a,13,'diel')
   for x in [90,230]:s.r(x-5,a,10,13,'cu');s.r(x-34,a+(9 if a>y else 0),68,4,'cu')
  t=y-13
  if id=='A003':s.r(53,t-14,217,14,'uf')
  for x in [68,109,210,253]:s.e(x,t-7,10,7,'solder')
  if si:
   s.r(52,t-36,84,22,'si')
   for j in range(4):s.r(184,t-23-9*j,86,9,'si')
  else:s.r(52,t-36,218,22,'si')
  b=y+48
  if inter:
   for x in [68,109,210,253]:s.e(x,b+6,10,6,'solder')
   slab(s,b+12,20,'core')
   for x in [68,109,210,253]:
    s.r(x-12,b+12,24,3,'cu');s.r(x-4,b+15,8,14,'cu');s.r(x-12,b+29,24,3,'cu')
   b+=32
  for x in [68,109,210,253]:s.e(x,b+9,13,9,'solder')
  s.tag((90,y+15,'TGV' if g else 'Insulated TSV' if si else 'Core via'),(153,y+23,'Glass core' if id=='A006' else 'Glass interposer' if g else 'Silicon interposer' if si else 'Organic core'),(90,t+3,'Upper RDL' if inter else 'ABF build-up'),(230,y+45,'Lower routing'),(68,t-7,'Microbump' if inter else 'Flip-chip bump'),(109,b+9,'BGA ball'))
  if inter:s.tag((148,b-9,'Package substrate'))
  if si:s.tag((80,t-26,'Logic die'),(220,t-44,'HBM stack'))
  if id=='A003':s.tag((147,t-7,'Underfill'),(157,t-24,'Silicon die'))
def pcb(s,id,i):
 if id=='B001':
  slab(s,102,9,'cu');slab(s,111,66,'core');slab(s,177,9,'cu')
  for y in [125,151]:
   for x in range(45,315,28):s.e(x,y,10,5,'glass')
  s.tag((93,106,'Copper foil'),(101,125,'Glass fiber bundle'),(173,139,'Resin matrix'))
 elif id=='B002':
  slab(s,162,30,'core');y=[98,117,115][i];slab(s,y,19 if not i else 162-y,'diel')
  for x in [58,209]:s.r(x,149,66,13,'cu')
  slab(s,y-9,9,'bar');s.arrow(166,60,166,y-10,'stress')
  if i==1:s.arrow(136,143,163,154,'flow');s.arrow(42,146,42,121,'heat')
  s.tag((120,y-4,'Heated platen'),(190,y+10,['Build-up film','Flowing resin','Cured dielectric'][i]),(90,154,'Inner trace'))
 elif id=='B006':
  for j,x in enumerate([30,131,232]):
   s.r(x,157,79,32,'diel');h=[25,3,8][j]
   if i<2:s.r(x,157-h,79,h,'cu')
   if i==1:
    if not j:s.r(x+19,123,40,9,'pr')
    else:s.r(x,117,20,40-h,'pr');s.r(x+59,117,20,40-h,'pr');s.r(x+20,128,39,29-h,'cu')
   if i==2:
    a=[8,1,4][j];s.p([(x+20+a,131),(x+59-a,131),(x+59,157),(x+20,157)],'cu')
   s.tag((x+39,173,['Subtractive','SAP','mSAP'][j]))
 else:
  sap=id=='B005';stage=i if sap else [0,1,2][i] if id=='B003' else 2
  slab(s,169,33,'core');s.r(24,162,83,7,'diel');s.r(233,162,87,7,'diel');s.r(107,162,126,7,'cu')
  depth=0 if stage==0 else 23 if id=='B003' and i==1 else 45
  if depth:gap(s,117,depth,28,17,'diel')
  if depth<45:slab(s,117+depth,45-depth,'diel')
  if id=='B003' and i<2:beam(s,117+depth)
  if (sap and i==1) or (id=='B003' and i==2) or (id=='B004' and i==0):
   s.line([(154,159),(166,156),(184,160)],'core',4);s.tag((168,157,'Resin smear'))
  if id=='B004' and i==1:s.arrow(170,72,170,150,'flow')
  if id=='B004' and i==2:s.line([(25+4*j,118+(j%2)*3) for j in range(28)],'diel',2);s.tag((96,119,'Conditioned surface'))
  if sap and i>=3:
   s.line([(24 if i<8 else 119,116),(142,116),(153,161),(187,161),(198,116),(320 if i<8 else 224,116)],'cu',3)
  if sap and i in [4,5,6]:
   if i==4:slab(s,84,31,'pr')
   else:s.r(24,84,95,31,'pr');s.r(224,84,96,31,'pr')
   s.tag((75,98,'Resist mold' if i>4 else 'Resist film'))
  if sap and i>=6:s.p([(143,115),(197,115),(186,161),(154,161)],'cu');s.r(119,96,105,20,'cu');s.tag((168,106,'Plated copper'))
  if sap and 3<=i<=7:s.tag((265,116,'Field seed'))
  s.tag((215,165,'Target pad'),(84,141,'Dielectric'))
def seedbreak(s):
 # Remove the locally missing film on the lumen side of the original wall.
 x1=144+5*36/84;x2=144+5*56/84
 s.g.append(f'<polygon points="{x1},140 {x1+8},140 {x2+8},160 {x2},160" fill="#fbfcf8"/>')
def glass(s,id,i):
 if id=='C001':
  s.p([(24,110),(31,102),(44,104),(79,103),(100,101),(116,105),(180,103),(200,110),(212,104),(320,103),(320,195),(24,187)],'glass')
  for x,b in [(55,188),(281,194)]:s.line([(x,105),(x,b)],'#596e74',1)
  s.tag((28,107,'Edge chip'),(101,102,'Roughness'),(201,109,'Surface pit'),(281,148,'Local thickness'));return
 if id in ['C002','C003']:
  if id=='C003' and i<2:
   slab(s,104,84,'glass');s.line([(170,104),(170,188)],'#786998',7,'4 2')
   if not i:beam(s,143)
   s.tag((170,158,'Modified track'))
  else:
   h=84 if i==2 else [0,42][i]
   if h:gap(s,104,h,26,20,'glass')
   if h<84:slab(s,104+h,84-h,'glass')
   if id=='C002' and i<2:beam(s,104+h)
   if id=='C002' and i==2:
    s.line([(142,105),(146,148),(148,187)],'#93663a',4,'3 3');s.e(141,104,8,3,'glass');s.tag((141,103,'Possible recast'),(146,149,'Heat-affected region'))
   if id=='C003':s.arrow(170,66,170,117,'flow');s.arrow(170,209,170,183,'flow');s.tag((170,89,'Etchant access'))
  s.tag((89,145,'Glass'));return
 if id=='C006':
  slab(s,129,36,'glass');s.r(159,129,22,36,'cu')
  for bot in [False,True]:
   q=Drawing(s.id+('-back' if bot else '-front'))
   if i==0:slab(q,114,15,'diel')
   else:gap(q,114,15,11,8,'diel')
   if 2<=i<=4:q.line([(24,113),(159,113),(162,128),(178,128),(181,113),(320,113)],'cu',2)
   if i in [3,4]:q.r(24,92,78,21,'pr');q.r(246,92,74,21,'pr')
   if i>=4:q.p([(159,113),(181,113),(178,129),(162,129)],'cu');q.r(102,101,144,13,'cu')
   if i==6:slab(q,85,16,'diel');q.r(218,85,11,16,'cu');q.r(213,79,61,6,'cu')
   s.g.append('<g'+(' transform="translate(0 294) scale(1 -1)"' if bot else '')+'>'+''.join(q.g)+'</g>');s.materials.update(q.materials)
  s.tag((171,146,'Filled TGV'),(81,123,'Top dielectric'),(82,174,'Back dielectric'))
  if i>=4:s.tag((198,107,'RDL copper'))
  if i==6:s.tag((224,92,'Interlayer via'))
  return
 si=id=='C007' and i==0;y=104;h=84;a=26;b=21
 if id=='C005':s.r(23,60,298,139,'#dbecee')
 gap(s,y,h,a,b,'si' if si else 'glass')
 if si:
  wall(s,y,h,a,b,4,'diel');a-=4;b-=4
  for yy in [100,188]:
   for x,w in [(24,124),(192,128)]:s.r(x,yy,w,4,'diel')
 if id!='C004' or i==0:wall(s,y,h,a,b,3,'bar');a-=3;b-=3
 wall(s,y,h,a,b,3,'cu');a-=3;b-=3
 for x,w in [(24,146-a),(170+a,150-a)]:s.r(x,101,w,3,'cu')
 if id=='C004':
  if i==0:s.arrow(157,67,150,109,'flow');s.tag((151,80,'PVD flux'),(145,124,'Adhesion layer'),(153,164,'Cu seed'))
  if i==1:s.tag((150,150,'Electroless Cu'),(254,102,'Activated surface'))
  if i==2:seedbreak(s);s.tag((146,150,'Seed gap'))
 if id=='C005':
  s.r(45,67,54,9,'cu');s.arrow(105,77,154,106,'flow')
  s.tag((69,72,'Soluble anode (+)'),(123,88,'Cu ion transport'),(266,102,'Cathode seed (-)'))
  if i<2:s.tag((170,145,'Electrolyte'))
  if i==1:wall(s,y,h,a,b,6,'cu')
 full=(id=='C005' and i==2) or id=='C007' or (id=='E001' and i!=1)
 if full:
  s.p([(170-a,y),(170+a,y),(170+b,y+h),(170-b,y+h)],'cu')
  s.r(115,97,110,7,'cu');s.r(115,188,110,5,'cu')
 if id=='E001':
  if i==1:seedbreak(s);s.tag((146,150,'Seed gap'))
  if i==2:s.e(170,148,10,32,'void');s.tag((170,111,'Closed mouth'))
  if i==3:s.e(170,150,9,18,'void');s.tag((170,148,'Internal void'))
  if i==4:s.line([(170,119),(168,145),(171,174)],'void',2);s.tag((169,144,'Center seam'))
 if id=='C007':s.tag((145,121,'Oxide liner' if si else 'Glass wall'),(153,167,'Barrier / adhesion'),(171,146,'Cu conductor'))
 s.tag((87,162,'Silicon' if si else 'Glass'))
def bump(s,id,i):
 if id=='D006':
  gap=[36,36,36,20,0,0][i];dx=12 if i<3 else 0
  for top in [False,True]:
   y=142-gap-23 if top else 142;x=48+(dx if top else 0);s.r(x,y,242,23,'diel');s.r(x,y-16 if top else y+23,242,16,'si')
   for off in [54,158]:
    recess=3 if i<5 else 0;s.r(x+off,y+(0 if top else recess),31,23-recess,'cu')
  if i==0:s.r(114,104,31,6,'cu');s.tag((128,108,'Overburden'))
  if i==2:s.line([(49,142),(290,142)],'#168788',2,'3 4');s.tag((175,142,'Activated surface'))
  if i>=4:s.tag((120,142,'Residual Cu gap' if i==4 else 'Cu-Cu connection'))
  s.tag((119,157,'Embedded pad'),(244,152,'Bond dielectric'));return
 if id=='D005':
  y=[83,108,115,115][i];dx=10 if not i else 0;slab(s,159,33,'core');s.r(130,151,80,8,'cu')
  if i==3:s.r(56,y,226,36,'uf')
  s.r(56+dx,y-22,226,22,'si');s.r(145+dx,y,50,23,'cu');s.r(145+dx,y+23,50,20 if i<2 else 13,'solder')
  if i>=2:s.r(145,148,50,3,'bar');s.tag((163,149,'Intermetallic layer'))
  if i in [1,2]:s.arrow(183,57,183,y-23,'stress');s.arrow(87,188,87,165,'heat')
  s.tag((167+dx,y+12,'Cu pillar'),(192,155,'Receiving pad'))
  if i==3:s.tag((87,137,'Capillary underfill'))
  return
 sop=id=='D004';slab(s,168,31,'core' if sop else 'si');s.r(119,158,102,10,'cu')
 for x,w in [(24,110),(206,114)]:s.r(x,154,w,14,'mask' if sop else 'diel')
 if id=='D001':
  for y,h,m in [(154,4,'bar'),(149,5,'bar'),(145,4,'gold')]:s.r(134,y,72,h,m)
  s.tag((121,162,'Bond pad'),(91,159,'Passivation'),(145,156,'Adhesion'),(173,151,'Diffusion barrier'),(196,147,'Wetting layer'));return
 if sop:
  s.r(134,155,72,3,'gold')
  if i==1:s.r(139,133,62,22,'solder')
  if i==2:s.p([(139,155),(143,144),(152,135),(166,130),(177,130),(192,137),(201,147),(203,155)],'solder');s.line([(229,130),(229,155)],'#536c71',1);s.tag((229,144,'Bump height'))
  s.tag((100,159,'Solder mask'),(159,156,'Surface finish'),(190,163,'Substrate pad'));return
 pillar=id=='D003';last=6 if pillar else 5
 if i<last-1:s.line([(24,153),(134,153),(134,157),(206,157),(206,153),(320,153)],'bar',3)
 else:s.r(141,154,58,4,'bar')
 if 1<=i<=(3 if pillar else 2):
  s.r(24,89,117,65,'pr');s.r(199,89,121,65,'pr');s.tag((84,111,'Patterned resist'))
 if pillar and i>=2:s.r(141,113,58,43,'cu');s.tag((160,135,'Cu pillar'))
 if i>=(3 if pillar else 2):
  y=113 if pillar else 156
  if i==last:s.p([(141,y),(144,y-11),(153,y-20),(168,y-23),(182,y-21),(196,y-10),(199,y)],'solder')
  else:h=14 if pillar else 33;s.r(141,y-h,58,h,'solder')
  s.tag((180,y-10,'Solder cap' if pillar else 'Solder bump'))
 s.tag((191,163,'Bond pad'),(145,156,'UBM / seed'))
def failure(s,id,i):
 if id=='E001':return glass(s,id,i)
 if id=='E002':
  slab(s,105,83,'glass');s.r(156,105,28,83,'cu')
  pts=[[],[(154,105),(141,116),(143,126),(132,136)],[(24,124),(50,136),(66,130),(81,138)],[(184,150),(201,165),(212,160),(229,177)]][i]
  if pts:s.line(pts,'crack',3);s.tag((*pts[1],['','Laser-associated flaw','Edge origin','Via-wall crack'][i]))
  if i==3:s.arrow(232,178,259,190,'crack');s.arrow(187,140,211,140,'stress')
  s.tag((170,143,'Cu fill'),(101,157,'Glass'))
 elif id=='E003':
  slab(s,151,42,'core');slab(s,114,37,'diel');s.r(80,144,170,7,'cu')
  if i:s.p([(88,151),(122,146),(162,142),(201,146),(227,151)],'void');s.tag((157,147,'Interface separation'))
  if i==2:
   for x in [120,147,186]:s.e(x,131,3,4,'#5495a5')
   s.tag((186,131,'Moisture hypothesis'))
  if i==3:s.arrow(181,122,229,122,'stress');s.arrow(144,174,98,174,'stress')
  s.tag((105,176,'Organic substrate'))
 elif id=='E004':
  bend=[0,0,25,-25][i];base=92
  for j,(h,m) in enumerate([(6,'cu'),(24,'diel'),(31,'core'),(24,'diel'),(6,'cu')]):
   xs=list(range(24,321,8));xs=xs[:19] if i and j==4 else xs
   pts=[(x,base+bend*(1-((x-172)/148)**2)) for x in xs];s.p(pts+[(x,y+h) for x,y in reversed(pts)],m);base+=h
  s.tag((65,95+bend*.45,'Top copper'),(96,180+bend*.73,'Bottom copper'),(170,137+bend,'Core'))
 else:
  slab(s,85,22,'si');slab(s,166,26,'core')
  for n,x in enumerate([103,227]):
   s.r(x-22,107,44,6,'cu');s.r(x-25,159,50,7,'cu')
   end=148 if i==1 or (i==4 and n) else 159
   if i==3 and not n:s.p([(x-20,113),(x+20,113),(x+22,139),(x+4,158),(x-4,158),(x-21,140)],'solder')
   else:s.r(x-20,113,40,end-113,'solder')
   if i==5:s.r(x-20,151,40,8,'bar');s.line([(x-19,153),(x-2,156),(x+13,153)],'crack',3)
   if i==6:s.line([(x-20,120),(x-9,125),(x-3,122),(x+10,127)],'crack',3)
  if i==2:s.r(122,138,86,9,'solder')
  s.tag((103,110,'Die pad'),(227,163,'Substrate pad'))
  if i:s.tag((*[(103,151),(161,143),(103,157),(227,153),(102,154),(101,123)][i-1],['Open gap','Bridge','Small wet area','Height mismatch','IMC fracture','Fatigue crack'][i-1]))
