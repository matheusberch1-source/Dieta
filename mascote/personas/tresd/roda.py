import sys,os;from acao import *
# (corpo, ação, quadros)
R=[(0,'parado',24),(0,'triste',24),(1,'oi',20),(1,'come',54),(1,'bebe',34),(1,'corre',12),(2,'treina',22),(2,'festa',14),(1,'dorme',22)]
L=[(i,n,k,N) for i,n,N in R for k in range(N)];L.sort(key=lambda a:a[0]);me,n=int(sys.argv[1]),int(sys.argv[2]);L=L[len(L)*me//n:len(L)*(me+1)//n];C={};os.makedirs('f',exist_ok=True)
for i,q,k,N in L:
    a=f'f/{i}_{q}_{k:03d}.png'
    if os.path.exists(a):continue
    if i not in C:C.clear();limpa();C[i]=Corpo(i,.0115,95000)
    limpa();cena(C[i],q,k/N,i);foto('tmp%d.png'%me,2.45,(440,458),alvo=(0,0,1.03),am=10);os.rename('tmp%d.png'%me,a)
