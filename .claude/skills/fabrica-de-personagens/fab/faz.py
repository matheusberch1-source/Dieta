import sys,time;sys.path.insert(0,'.')
from zeca import *;from glb import grava
t=time.time();o,p,e=faz(sys.argv[1]);grava(sys.argv[2],o,p,e);print(sys.argv[1],sum(len(q['t']) for q in p),'tri',round(time.time()-t,1),'s',len(o),'ossos')
