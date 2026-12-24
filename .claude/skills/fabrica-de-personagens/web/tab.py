import re,sys
for g in 'bebe crianca jovem forte gordo'.split():
    t=open(f'out/m_{g}.txt').read();print(g,{k:max([float(x) for x in re.findall(k+r' (0\.\d+|\d\.\d+)',t)]+[0]) for k in('braco','perna','rabo','treme')},'ERRO' if 'rror' in t else '',t.count('\n'))
    for l in t.split('\n'):
        if re.search(r'(braco|perna) 0\.(1[2-9]|[2-9])|rabo 0\.(1[6-9]|[2-9])|treme (0\.[7-9]|[1-9])',l):print('  ',l)
