import sys;from acao import *
i=int(sys.argv[1]);B=None
for q in sys.argv[2:]:
    n,u=q.split(':');limpa();B=B or Corpo(i,.013,80000);cena(B,n,float(u),i);foto(f'p_{i}_{n}{u}.png',2.45,(380,400),alvo=(0,0,1.02),am=14)
