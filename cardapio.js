/* ---------- entender comida sem internet: o que o brasileiro come, com medidas caseiras ----------
   nome | jeitos de falar | valores por 100 g (kcal,proteína,carbo,gordura,fibra) ou =nome na tabela | porção comum em g | medidas (un = 1 unidade) */
const PRATOS=`
Arroz branco|arroz branco,arroz|=Arroz, tipo 1, cozido|100|colher 25;servir 45;xicara 160;prato 250;concha 90
Arroz integral|arroz integral|=Arroz, integral, cozido|100|colher 25;servir 45;xicara 160;prato 250
Arroz à grega|arroz a grega|150,3,28,3,1.5|100|colher 25;servir 45
Risoto|risoto,risotto|170,5,22,6.5,.8|250|colher 25;prato 350
Baião de dois|baiao de dois|170,7,23,5.5,4|200|colher 25;concha 120
Feijão|feijao carioca,feijao carioquinha,feijao|=Feijão, carioca, cozido|100|colher 20;concha 100
Feijão preto|feijao preto|=Feijão, preto, cozido|100|colher 20;concha 100
Feijoada|feijoada|=Feijoada|250|concha 130;prato 400;colher 25
Feijão tropeiro|feijao tropeiro,tutu de feijao,tutu|152,10.2,19.6,6.8,3.6|120|colher 25;servir 45
Lentilha|lentilha|=Lentilha, cozida|100|colher 20;concha 100
Grão-de-bico|grao de bico|150,8.9,25,2.6,7|80|colher 20;concha 100
Ervilha|ervilha|=Ervilha, enlatada, drenada|40|colher 20
Milho verde|milho verde,milho cozido,espiga de milho,milho|120,4,25,1.5,3|50|un 100;colher 20
Macarrão|macarrao cozido,macarrao,espaguete,massa,talharim,penne,macarrao alho e oleo|150,5,29,1.5,1.5|200|colher 25;pegador 110;prato 350
Macarrão à bolonhesa|macarrao a bolonhesa,macarrao bolonhesa,macarrao com carne moida,espaguete a bolonhesa,macarronada|=Macarrão, molho bolognesa|250|pegador 110;prato 350;colher 25
Macarrão integral|macarrao integral|135,5.5,27,1,4|200|colher 25;pegador 110;prato 350
Miojo|miojo,lamen,macarrao instantaneo|=Macarrão, instantâneo|80|un 80;pacote 80
Lasanha|lasanha a bolonhesa,lasanha|160,9,13,8,1|250|un 300;pedaco 250;fatia 250
Nhoque|nhoque,inhoque|150,4,27,3,1.5|250|prato 300;colher 25
Batata cozida|batata cozida,batata inglesa,batata|=Batata, inglesa, cozida|130|un 130;colher 30
Batata frita|batata frita,batatas fritas,fritas,batata rustica|=Batata, inglesa, frita|120|un 120;porcao 150;colher 25;pacote 110
Batata doce|batata doce|=Batata, doce, cozida|130|un 150;fatia 40;colher 30
Batata palha|batata palha|540,6,50,36,3.5|15|colher 8;punhado 20
Purê de batata|pure de batata,pure|100,2,15,3.6,1.3|100|colher 40;servir 60
Mandioca cozida|mandioca cozida,mandioca,aipim,macaxeira|=Mandioca, cozida|100|pedaco 50;colher 30
Mandioca frita|mandioca frita,aipim frito|=Mandioca, frita|100|pedaco 40;porcao 150
Polenta|polenta,angu|90,2,17,1.5,1|120|fatia 80;colher 35
Farofa|farofa|=Mandioca, farofa, temperada|30|colher 15;servir 30
Farinha de mandioca|farinha de mandioca,farinha|=Farinha, de mandioca, crua|15|colher 15
Cuscuz|cuscuz|=Cuscuz, de milho, cozido com sal~113,2.2,25,.7,2.1|135|fatia 100;pedaco 100;un 200;colher 25
Tapioca|tapioca,beiju|336,0,82,.3,.5|70|un 70;colher 15
Crepioca|crepioca|190,9,20,8,0|110|un 110
Pão francês|pao frances,pao de sal,paozinho,cacetinho,pao|=Pão, trigo, francês|50|un 50;fatia 15
Pão de forma|pao de forma,fatia de pao,pao de sanduiche,torrada|253,9.4,44,2.7,2.5|50|un 25;fatia 25
Pão integral|pao integral,pao de forma integral|=Pão, trigo, forma, integral|50|un 25;fatia 25
Pão de queijo|pao de queijo|=Pão, de queijo, assado~363,5.1,34,25,.6|60|un 40
Pão na chapa|pao na chapa,pao com manteiga,pao com margarina|350,7.5,50,13,2|60|un 60
Pão com ovo|pao com ovo,pao e ovo|250,11,28,10,1.1|105|un 105
Pão com queijo|pao com queijo,pao e queijo|320,13,41,11,1.6|75|un 75
Pão com queijo e presunto|pao com queijo e presunto,pao com presunto e queijo,misto frio,sanduiche natural|250,13,30,9,1.6|110|un 110
Misto quente|misto quente,misto|283,14,28,13,1.4|110|un 110
Bisnaguinha|bisnaguinha,bisnaga|300,8,52,6,2|40|un 20
Croissant|croissant|406,8,46,21,2.6|70|un 70
Ovo cozido|ovo cozido,ovo de galinha,ovo|=Ovo, de galinha, inteiro, cozido/10minutos|50|un 50
Ovo frito|ovo frito|=Ovo, de galinha, inteiro, frito|50|un 50
Ovo mexido|ovo mexido,ovos mexidos|165,12.5,1.5,12,0|100|un 55;colher 25
Clara de ovo|clara de ovo,clara|=Ovo, de galinha, clara, cozida/10minutos|33|un 33
Omelete|omelete|170,11.5,1.5,13,0|120|un 120
Peito de frango grelhado|peito de frango grelhado,peito de frango,file de frango grelhado,file de frango,frango grelhado,bife de frango,frango|=Frango, peito, sem pele, grelhado|120|un 120;fatia 30;pedaco 60;colher 25
Frango desfiado|frango desfiado,peito de frango desfiado|=Frango, peito, sem pele, cozido|80|colher 20;xicara 130
Frango assado|frango assado,sobrecoxa assada,sobrecoxa,coxa e sobrecoxa|=Frango, sobrecoxa, com pele, assada|130|un 100;pedaco 100
Coxa de frango|coxa de frango,coxa assada,drumet|=Frango, coxa, com pele, assada|90|un 55;pedaco 55
Asa de frango|asa de frango,asinha,tulipa|290,27,0,19.5,0|100|un 35
Frango frito|frango frito,frango empanado,frango a passarinho,frango a milanesa,file de frango a milanesa,file de frango empanado,balde de frango|260,23,10,14,.4|150|un 60;pedaco 60;porcao 250
Nuggets|nuggets,nugget,empanado de frango|=Carne, frango, empanado, tipo nuggets, congelado, assado (s/ óleo)|110|un 22
Frango à parmegiana|frango a parmegiana,parmegiana de frango,file a parmegiana,parmegiana|230,18,10,13,.8|220|un 250;porcao 250
Estrogonofe de frango|strogonoff de frango,estrogonofe de frango,strogonoff,estrogonofe|=Estrogonofe de frango|180|concha 130;colher 30;servir 60;prato 400
Estrogonofe de carne|strogonoff de carne,estrogonofe de carne|=Estrogonofe de carne|180|concha 130;colher 30;servir 60
Carne moída|carne moida,patinho moido,guisado|=Carne, bovina, acém, moído, cozido|100|colher 25;servir 50
Patinho grelhado|patinho grelhado,patinho|=Carne, bovina, patinho, sem gordura, grelhado|120|un 120
Bife|bife grelhado,bife acebolado,bife,contra file,contrafile,file mignon,mignon,carne grelhada,carne de boi,carne assada,carne|=Carne, bovina, contra-filé, sem gordura, grelhado|120|un 120;fatia 50;pedaco 60;colher 25
Alcatra|alcatra,maminha,coxao mole|=Carne, bovina, miolo de alcatra, sem gordura, grelhado|120|un 120;fatia 40;pedaco 60
Picanha|picanha|=Carne, bovina, picanha, com gordura, grelhada|150|un 120;fatia 80;pedaco 80
Bife à milanesa|bife a milanesa,carne a milanesa|=Carne, bovina, contra-filé, à milanesa|130|un 130
Bife à parmegiana|bife a parmegiana,parmegiana de carne,file mignon a parmegiana|270,18,11,17,.8|220|un 250;porcao 250
Carne de panela|carne de panela,carne cozida,musculo,acem|215,27,0,11.5,0|120|pedaco 50;colher 25;concha 120
Costela bovina|costela bovina,costela de boi,costela|=Carne, bovina, costela, assada|150|pedaco 100;un 100
Cupim|cupim|=Carne, bovina, cupim, assado|120|fatia 40;pedaco 60
Churrasco|churrasco,carne de churrasco|270,27,0,18,0|200|pedaco 40;prato 350;un 60
Espetinho|espetinho de carne,espetinho,espeto|230,27,1,13,0|90|un 90
Espetinho de frango|espetinho de frango,espeto de frango|175,29,1,6,0|90|un 90
Fígado|figado|=Carne, bovina, fígado, grelhado|100|un 100
Carne seca|carne seca,carne de sol,charque|=Carne, bovina, charque, cozido~263,36.4,0,12,0|80|colher 20;pedaco 40
Lombo de porco|lombo de porco,lombo|=Porco, lombo, assado|120|fatia 50;un 100
Bisteca de porco|bisteca de porco,bisteca,carne de porco,pernil|=Porco, bisteca, grelhada~280,28.9,0,17.4,0|120|un 120;fatia 50;pedaco 60
Costelinha de porco|costelinha de porco,costelinha,costela de porco,ribs|=Porco, costela, assada|150|un 45;pedaco 45
Torresmo|torresmo|=Toucinho, frito~697,27.3,0,64.3,0|40|un 25;pedaco 25;porcao 100
Linguiça|linguica toscana,linguica,linguica de porco|=Lingüiça, porco, grelhada|80|un 80;pedaco 25;fatia 10
Linguiça de frango|linguica de frango|=Lingüiça, frango, grelhada~244,18.2,0,18.4,0|80|un 80;pedaco 25
Calabresa|calabresa acebolada,linguica calabresa,calabresa|300,16,3,25,0|60|un 100;fatia 5;porcao 150;pedaco 15
Salsicha|salsicha|=Salsicha, aquecida|50|un 45
Bacon|bacon|540,37,1.4,42,0|20|fatia 10;colher 8
Presunto|presunto|=Presunto, sem capa de gordura|30|fatia 15;un 15
Mortadela|mortadela|=Mortadela|30|fatia 15;un 15
Peito de peru|peito de peru,blanquet de peru|105,18,2.5,2.5,0|30|fatia 15;un 15
Salame|salame|=Salame|20|fatia 5;un 5
Peixe grelhado|peixe grelhado,peixe assado,peixe,file de peixe,tilapia grelhada,tilapia,merluza,pescada|120,25,0,2.5,0|120|un 120;posta 120;pedaco 60
Peixe frito|peixe frito,tilapia frita,peixe a milanesa,iscas de peixe,isca de peixe|220,20,9,11.5,.3|130|un 120;posta 120;porcao 250
Salmão|salmao grelhado,salmao|=Salmão, sem pele, fresco, grelhado|120|un 130;posta 130
Atum em lata|atum em lata,atum em agua,atum|116,26,0,1,0|85|lata 120;colher 20;un 120
Sardinha em lata|sardinha em lata,sardinha|=Sardinha, conserva em óleo|85|lata 85;un 35
Camarão|camarao|115,22,1,2.2,0|100|un 12;colher 25;porcao 200
Sushi|sushi,uramaki,hossomaki,niguiri,hot roll,hot filadelfia,combinado,comida japonesa|=Sushi, (arroz para sushi (c/ vinagre de arroz, açúcar e sal), alga nori, salmão e cream cheese)|240|un 27;pedaco 27;peca 27;porcao 240
Sashimi|sashimi|168,19.3,0,9.7,0|100|un 14;pedaco 14;peca 14;fatia 14
Temaki|temaki|=Temaki, (arroz para sushi (c/ vinagre de arroz, açúcar e sal), nori, salmão grelhado, cream cheese e cebolinha|140|un 140
Yakisoba|yakisoba|=Yakisoba|400|un 450;prato 400;caixa 450;porcao 450
Poke|poke|140,8,17,4.5,1.5|400|un 400;tigela 400
Pizza de muçarela|pizza de mucarela,pizza mucarela,pizza de queijo,pizza|265,12,28,11.5,1.6|240|un 960;fatia 120
Pizza de calabresa|pizza de calabresa,pizza calabresa|275,12,27,13,1.6|240|un 960;fatia 120
Pizza de frango com catupiry|pizza de frango com catupiry,pizza frango com catupiry,pizza de frango,pizza frango catupiry,pizza frango|250,13,25,11,1.5|250|un 1000;fatia 125
Pizza portuguesa|pizza portuguesa,pizza a portuguesa|250,12,25,11.5,1.6|250|un 1000;fatia 125
Pizza marguerita|pizza marguerita,pizza margherita,pizza margarita|250,11,28,10.5,1.7|240|un 960;fatia 120
Pizza quatro queijos|pizza quatro queijos,pizza 4 queijos,pizza de quatro queijos|300,14,27,15.5,1.4|240|un 960;fatia 120
Pizza de pepperoni|pizza de pepperoni,pizza pepperoni|290,13,27,14.5,1.6|240|un 960;fatia 120
Pizza de chocolate|pizza de chocolate,pizza doce,pizza chocolate,pizza de brigadeiro|340,6.5,47,14,1.6|220|un 880;fatia 110
X-burger|x burger,x burguer,cheeseburger,cheese burger,x hamburguer,hamburguer com queijo|255,14,20,13.5,1.2|200|un 200
Hambúrguer artesanal|hamburguer artesanal,smash burger,smash,sanduiche de hamburguer,hamburguer,burger,burguer|260,14.5,18,14.5,1.1|250|un 250
X-salada|x salada,cheese salada|235,12,18,13,1.3|250|un 250
X-bacon|x bacon,cheese bacon|275,14.5,17,16.5,1.1|260|un 260
X-tudo|x tudo,x egg,x egg bacon,x frango,x calabresa|255,13,16,15.5,1.2|350|un 350
Lanche|lanche,sanduiche,bauru,beirute|250,13,24,11.5,1.4|220|un 220
Big Mac|big mac|=Sanduíche, Big Mac, McDonald´s|210|un 210
Cachorro-quente|cachorro quente,hot dog,dogao,dog|=Sanduíche, cachorro quente (c/ pão hot dog e salsicha), c/ catchup, mostarda e maionese|180|un 180
Kebab|kebab,shawarma,wrap,burrito|215,11,22,9,1.8|280|un 280
Coxinha|coxinha de frango,coxinha,risole,croquete,bolinha de queijo,salgado frito,salgado|=Coxinha de frango, frita|100|un 100;porcao 250
Coxinha pequena|mini coxinha,salgadinho de festa,salgadinhos de festa,mini salgado|=Coxinha de frango, frita|100|un 20
Pastel|pastel de carne,pastel de frango,pastel|=Pastel, de carne, frito|100|un 100
Pastel de queijo|pastel de queijo|=Pastel, de queijo, frito|90|un 90
Esfiha de carne|esfiha de carne,esfiha aberta,esfiha,esfirra de carne,esfirra,esfirra aberta,sfiha,esfiha frango,esfiha calabresa|250,11,29,10,1.4|80|un 80
Esfiha de queijo|esfiha de queijo,esfirra de queijo,esfiha de mucarela|290,12.5,31,13,1.2|80|un 80
Quibe|quibe,kibe|=Quibe, frito|80|un 80
Empada|empada,empadinha|=Empada de frango, pré-cozida, assada|70|un 70
Enroladinho|enroladinho de salsicha,enroladinho,joelho,italiano,folhado|300,9.5,31,15,1.2|100|un 100
Torta salgada|torta de frango,torta salgada,empadao,quiche|260,9,22,15,1.2|150|un 150;fatia 150;pedaco 150
Panqueca de carne|panqueca de carne,panqueca de frango,panqueca|170,10,15,8,.9|150|un 100
Escondidinho|escondidinho de carne seca,escondidinho|150,9,14,6.5,1.2|300|porcao 300;colher 35
Sopa|sopa de legumes,sopa,caldo verde,canja,caldo|55,3,7,1.6,1|350|concha 130;prato 350;tigela 350;copo 240
Marmita|marmita,marmitex,prato feito,pf|150,8.5,18,4.8,2|500|un 500;prato 500
Salada de folhas|salada verde,salada de alface,salada de folhas,salada,alface,rucula,agriao|=Alface, crespa, crua|50|folha 10;prato 80;tigela 80;colher 8
Tomate|tomate|=Tomate, com semente, cru|60|un 100;fatia 15;rodela 15;colher 15
Cenoura|cenoura cozida,cenoura ralada,cenoura|=Cenoura, crua|50|un 90;colher 15
Beterraba|beterraba|=Beterraba, cozida|50|un 90;colher 18
Brócolis|brocolis|=Brócolis, cozido|80|colher 20;ramo 25;un 25
Couve-flor|couve flor|=Couve-flor, cozida|80|colher 25;ramo 25
Couve refogada|couve refogada,couve|=Couve, manteiga, refogada~90,1.7,8.7,6.6,5.7|45|colher 20
Abobrinha|abobrinha|=Abobrinha, italiana, cozida~15,1.1,3,.2,1.6|80|colher 25
Abóbora|abobora,moranga,cabotia|=Abóbora, cabotian, cozida~48,1.4,10.8,.7,2.5|90|colher 35;pedaco 60
Chuchu|chuchu|=Chuchu, cozido|80|colher 25
Quiabo|quiabo|=Quiabo, cru~30,1.9,6.4,.3,4.6|60|colher 20
Vagem|vagem|=Vagem, crua~25,1.8,5.3,.2,2.4|60|colher 20
Pepino|pepino|=Pepino, cru|50|un 150;fatia 6;rodela 6
Repolho|repolho|=Repolho, branco, cru|40|colher 12
Legumes|legumes refogados,legumes cozidos,legumes,seleta de legumes,verduras|45,2,8.5,.5,2.8|100|colher 25
Maionese de batata|maionese de batata,salada de maionese,salpicao|=Salada, de legumes, com maionese|100|colher 35
Vinagrete|vinagrete|40,.8,4,2.4,1|40|colher 15
Cebola|cebola|=Cebola, crua|20|un 90;fatia 10;rodela 10
Queijo muçarela|queijo mucarela,mucarela,queijo mussarela,mussarela,queijo prato,queijo|=Queijo, mozarela|30|fatia 20;un 20;pedaco 30
Queijo minas|queijo minas,queijo branco,queijo fresco,queijo coalho|=Queijo, minas, frescal|40|fatia 30;un 30;pedaco 30
Cottage|queijo cottage,cottage|98,11,3,4,0|50|colher 25
Requeijão|requeijao cremoso,requeijao,cream cheese,catupiry|257,9.6,2.4,23.4,0|20|colher 25;cha 10;ponta 10
Manteiga|manteiga|=Manteiga, com sal|8|colher 12;cha 5;ponta 5
Margarina|margarina|=Margarina, com óleo hidrogenado, com sal (65% de lipídeos)~596,0,0,67,0|8|colher 12;cha 5;ponta 5
Leite integral|leite integral,leite|61,3.2,4.7,3.3,0|200|copo 240;xicara 200;colher 15;caixa 1000
Leite desnatado|leite desnatado|35,3.4,4.9,.2,0|200|copo 240;xicara 200;caixa 1000
Café com leite|cafe com leite,pingado,cappuccino,capuccino,latte|45,2,5.5,1.7,0|200|copo 200;xicara 200;un 200;caneca 300
Café sem açúcar|cafe sem acucar,cafe preto,cafezinho,cafe puro,expresso,cafe|=Café, infusão 10%|50|copo 200;xicara 50;un 50;caneca 250
Café com açúcar|cafe com acucar,cafe adocado,cafe doce|=Bebida, café, infusão 10%, c/ açúcar|50|copo 200;xicara 50;un 50
Chá|cha mate,cha verde,cha,mate,chimarrao,terere|1,0,.2,0,0|200|copo 240;xicara 200;caneca 300;lata 340
Achocolatado|achocolatado,leite com chocolate,leite com nescau,leite com toddy,toddynho,nescau,toddy|=Leite, de vaca, achocolatado|200|copo 240;un 200;caixa 200;colher 15;caneca 300
Iogurte natural|iogurte natural,iogurte|=Iogurte, natural|170|un 170;pote 170;copo 200;colher 20
Iogurte de frutas|iogurte de morango,iogurte de fruta,iogurte de frutas,danone,danoninho,iogurte com mel|=Iogurte, sabor morango|170|un 100;pote 170;copo 200
Iogurte proteico|iogurte proteico,yopro,iogurte grego,bebida proteica,iogurte de proteina|60,9.5,5,.2,0|250|un 250;pote 160;garrafa 250
Whey|whey protein,whey,proteina em po,shake de whey,shake de proteina,wey,uei|400,80,8,6,0|30|un 30;scoop 30;dose 30;colher 15;copo 30
Creatina|creatina|0,0,0,0,0|5|un 5;dose 5;scoop 5;colher 5;cha 3
Barra de proteína|barra de proteina,barrinha de proteina,barra proteica|360,33,33,11,5|45|un 45
Barra de cereal|barra de cereal,barrinha de cereal,barrinha|400,5,75,9,4|22|un 22
Aveia|aveia em flocos,aveia|=Aveia, flocos, crua|30|colher 10;xicara 80
Granola|granola|420,10,68,12,7|40|colher 12;xicara 100;punhado 30
Sucrilhos|sucrilhos,cereal matinal,cereal|=Cereal matinal, milho, açúcar~377,4.7,88.8,.7,2.1|40|xicara 35;tigela 50;colher 8
Banana|banana prata,banana|=Banana, prata, crua|80|un 80;fatia 8;rodela 8
Banana nanica|banana nanica,banana da terra,banana frita|100,1.4,26,.2,2|100|un 100
Maçã|maca|=Maçã, Fuji, com casca, crua|130|un 130;fatia 20
Laranja|laranja|=Laranja, pêra, crua|140|un 140
Mexerica|mexerica,tangerina,bergamota,ponkan|=Tangerina, Poncã, crua|130|un 130
Mamão|mamao papaia,mamao formosa,mamao|=Mamão, Papaia, cru|150|un 270;fatia 150;pedaco 100
Melancia|melancia|=Melancia, crua|200|fatia 200;pedaco 100
Melão|melao|=Melão, cru|150|fatia 120;pedaco 60
Abacaxi|abacaxi|=Abacaxi, cru|100|fatia 90;rodela 90
Manga|manga|=Manga, Palmer, crua|150|un 200;pedaco 50
Morango|morango|=Morango, cru|100|un 12;xicara 150;punhado 60
Uva|uva|=Uva, Itália, crua|100|un 8;cacho 150;punhado 60
Pera|pera|=Pêra, Williams, crua~53,.6,14,.1,3|130|un 130
Abacate|abacate|=Abacate, cru|100|un 400;colher 40;fatia 50
Kiwi|kiwi|=Kiwi, cru|75|un 75
Goiaba|goiaba|=Goiaba, vermelha, com casca, crua|150|un 150
Maracujá|maracuja|=Maracujá, cru|50|un 50
Limão|limao|=Limão, tahiti, cru|30|un 60
Açaí|acai na tigela,acai com granola,acai|=Açaí, polpa, com xarope de guaraná e glucose|300|copo 300;tigela 400;un 300;pote 500;colher 25
Salada de frutas|salada de fruta,salada de frutas,frutas,fruta|60,.7,15,.2,1.8|150|copo 180;tigela 200;xicara 150;colher 25;un 130
Castanhas|castanha de caju,castanha do para,castanha,castanhas,nozes,amendoas,amendoa,mix de castanhas|600,18,22,50,7|25|un 3;punhado 25;colher 12
Amendoim|amendoim japones,amendoim|=Amendoim, torrado, salgado|30|punhado 30;colher 15;pacote 50
Pasta de amendoim|pasta de amendoim,manteiga de amendoim|=Pasta de amendoim, integral|15|colher 15;cha 8
Paçoca|pacoca|=Paçoca, amendoim|20|un 20
Azeite|azeite de oliva,azeite,oleo|=Azeite, de oliva, extra virgem|8|colher 8;cha 3;fio 5
Maionese|maionese|=Maionese, tradicional com ovos|12|colher 15;cha 6;sache 7
Ketchup|ketchup,catchup,mostarda,molho barbecue,barbecue|110,1.2,26,.2,.5|12|colher 15;sache 7
Molho de tomate|molho de tomate,molho|=Tomate, molho industrializado|60|colher 20;concha 100
Creme de leite|creme de leite|=Creme de Leite|20|colher 20;caixa 200
Leite condensado|leite condensado|=Leite, condensado|20|colher 20;lata 395;caixa 395
Açúcar|acucar|=Açúcar, refinado|10|colher 12;cha 5;sache 5
Mel|mel|=Mel, de abelha|15|colher 20;cha 8
Doce de leite|doce de leite|=Doce, de leite, cremoso~306,5.5,59.5,6,0|20|colher 20
Goiabada|goiabada,geleia|270,.4,70,.1,2|30|fatia 30;colher 20
Chocolate|chocolate ao leite,chocolate,bombom,barra de chocolate|=Chocolate, ao leite|25|un 25;quadradinho 6;pedaco 10;barra 90;fatia 10
Chocolate amargo|chocolate amargo,chocolate meio amargo|=Chocolate, meio amargo|25|un 25;quadradinho 6;pedaco 10;barra 90
Bis|bis,kitkat,kit kat|520,5.5,63,28,1.5|20|un 7;pacote 100
Leite em pó|leite em po,leite ninho,ninho|497,25,39,27,0|25|colher 13;copo 25
Gelatina|gelatina|62,1.4,14,0,0|110|un 110;taca 110;pote 110;colher 25
Gelatina zero|gelatina zero,gelatina diet|8,1.5,.3,0,0|110|un 110;taca 110;pote 110
Brigadeiro|brigadeiro,beijinho,docinho|370,5,62,12,1|20|un 20;colher 25
Bolo|bolo simples,bolo de cenoura,bolo de fuba,bolo de milho,bolo de laranja,bolo|=Bolo, pronto, milho|80|fatia 80;pedaco 80;un 80
Bolo de chocolate|bolo de chocolate,bolo de aniversario,bolo recheado,torta de chocolate,torta doce,brownie|370,5.2,52,16,1.8|100|fatia 100;pedaco 100;un 80
Pudim|pudim de leite,pudim,mousse,flan|220,5,36,6.5,0|120|fatia 120;pedaco 120;un 120;taca 120
Sorvete|sorvete,milk shake,milkshake|=Sorvete, industrializado (média de diferentes sabores)|100|bola 60;un 100;copo 250;taca 180;pote 500;casquinha 100;colher 25
Picolé|picole|110,1.5,20,3,0|60|un 60
Biscoito recheado|biscoito recheado,bolacha recheada,oreo,trakinas|472,5.7,70,19,2.2|45|un 14;pacote 130
Bolacha água e sal|bolacha de agua e sal,biscoito agua e sal,bolacha agua e sal,cream cracker,biscoito salgado,bolacha salgada|=Biscoito, salgado, cream cracker|30|un 7;pacote 170
Bolacha maisena|bolacha maria,bolacha de maisena,biscoito maisena,bolacha maisena,bolacha,biscoito,cookie|=Biscoito, doce, maisena|30|un 6;pacote 170
Biscoito de polvilho|biscoito de polvilho,polvilho|=Biscoito, polvilho doce|20|un 3;punhado 15;pacote 100
Salgadinho|salgadinho de pacote,salgadinho,doritos,cheetos,ruffles,batata chips,chips|530,6.5,54,32,4|45|pacote 45;punhado 20;un 45
Pipoca|pipoca doce,pipoca|=Pipoca, com óleo de soja, sem sal|40|xicara 10;pacote 80;tigela 40;balde 100;saco 40;punhado 8
Refrigerante|refrigerante de cola,refrigerante cola,refrigerante,coca cola,coca,pepsi,refri|=Refrigerante, tipo cola|350|copo 240;lata 350;garrafa 600;un 350;caneca 300;litro 1000
Guaraná|refrigerante guarana,guarana,fanta,sprite,soda|=Refrigerante, tipo guaraná|350|copo 240;lata 350;garrafa 600;un 350;caneca 300
Refrigerante zero|coca cola zero,coca zero,refrigerante zero,refri zero,guarana zero,pepsi zero,fanta zero,sprite zero,coca diet,refrigerante cola zero,refrigerante guarana zero|0,0,0,0,0|350|copo 240;lata 350;garrafa 600;un 350
Suco de laranja|suco de laranja,suco natural de laranja|=Laranja, pêra, suco|240|copo 240;un 300;garrafa 300;caixa 200;jarra 1000
Suco|suco de uva,suco de caixinha,suco natural,suco de maracuja,suco de limao,limonada,suco de abacaxi,suco,nectar,suco de manga,suco de morango|45,.3,11,.1,.2|240|copo 240;un 240;garrafa 300;caixa 200;lata 290;jarra 1000
Suco zero|suco zero,suco em po zero,clight,suco sem acucar|3,0,.5,0,0|240|copo 240;un 240
Água de coco|agua de coco|=Coco, água de|240|copo 240;un 300;caixa 200;garrafa 300
Isotônico|isotonico,gatorade,powerade|24,0,6,0,0|500|un 500;garrafa 500;copo 240
Energético|energetico,red bull,monster|45,0,11,0,0|250|lata 250;un 250;copo 240
Energético zero|energetico zero,energetico sem acucar,monster zero,red bull zero|5,0,1,0,0|250|lata 250;un 250
Vitamina de fruta|vitamina de banana,vitamina de fruta,vitamina de morango,vitamina de abacate,vitamina|85,2.8,13,2.5,.8|300|copo 300;un 300;caneca 300
Cerveja|cerveja,chopp,chope|=Cerveja, pilsen 2|350|copo 300;lata 350;garrafa 600;un 350;latao 473;caneca 400
Vinho|vinho tinto,vinho branco,vinho|85,.1,2.6,0,0|150|taca 150;copo 200;garrafa 750;un 150
Caipirinha|caipirinha,caipiroska,drink|140,0,14,0,0|250|copo 250;un 250
Cachaça|cachaca,pinga,vodka,whisky,gin,tequila|=Cana, aguardente 1~216,0,0,0,0|50|dose 50;copo 50;un 50
Soja|proteina de soja,pts,soja|110,15,9,.6,5|80|colher 20
Tofu|tofu|=Soja, queijo (tofu)|80|fatia 50;pedaco 50;colher 25
`.trim().split("\n").map(l=>{const[n,a,v,g,m]=l.split("|");return{n,a:a.split(","),v,g:+g,m:Object.fromEntries(m.split(";").map(x=>{const i=x.lastIndexOf(" ");return[x.slice(0,i),+x.slice(i+1)]}))}});
/* valores de um prato: da tabela quando existe, senão os escritos aqui */
let tacoNome=null;
function valores(p){
  if(p.f&&p.src===taco)return p.f;
  if(tacoNome?.src!==taco)tacoNome={src:taco,m:new Map(taco.map(f=>[f[0],f]))};
  const[ref,own]=p.v[0]==="="?p.v.slice(1).split("~"):[null,p.v],t=ref&&tacoNome.m.get(ref),o=own?.split(",").map(Number);
  if(!t&&!o)return null;p.src=taco;return p.f=t?[p.n,...t.slice(1)]:[p.n,...o];
}
/* singular simples, para "ovos", "pães", "limões" e "fatias" darem no mesmo */
const umso=w=>w.length<4?w:w.replace(/(?:oes|aes)$/,"ao").replace(/([rz])es$/,"$1").replace(/ns$/,"m").replace(/(?:eis)$/,"el").replace(/(?:ais)$/,"al").replace(/([^s])s$/,"$1");
const chave=s=>norm(s).replace(/\bx[ -]*(?=(burg|salada|bacon|tudo|egg|frango|calabresa|hamb))/g,"x ").replace(/[^a-z0-9 ]+/g," ").split(" ").filter(Boolean).map(umso).join(" ");
/* "pizza de calabresa" também vale sem o "de" */
const semDe=s=>s.replace(/\b(?:de|da|do|a|o|ao|na|no|em)\b/g," ").replace(/\s+/g," ").trim();
let pratoIdx=null;
function indice(){
  if(pratoIdx)return pratoIdx;const m=new Map();
  for(const p of PRATOS)for(const a of p.a){const k=semDe(chave(a));if(!m.has(k))m.set(k,p)}
  return pratoIdx={m,max:Math.max(...[...m.keys()].map(k=>k.split(" ").length)),junto:PRATOS.flatMap(p=>p.a).filter(a=>/ (com|e) /.test(a)).concat("frango com catupiry").sort((a,b)=>b.length-a.length).map(a=>chave(a))};
}

/* ---- números e medidas ---- */
const NUMS={meio:.5,meia:.5,metade:.5,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,duzia:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,duzentas:200,trezentos:300,trezentas:300,quatrocentos:400,quatrocentas:400,quinhentos:500,quinhentas:500};
const MEDIDA=[[/^colher(?:es)? (?:(?:de |das? )?servir|de arroz(?= de )|grandes?)\b/,"servir"],[/^(?:escumadeiras?)\b/,"servir"],[/^colher(?:es)? (?:de |das? )?(?:cha|cafe|sobremesa|pequenas?|chazinho)\b/,"cha"],[/^colher(?:es)?(?: (?:de |das? )?sopa)?(?: cheias?| rasas?)?\b/,"colher"],[/^colherada?s?\b/,"colher"],
  [/^conchas?(?: cheias?)?\b/,"concha"],[/^xicaras?(?: (?:de )?cha)?\b/,"xicara"],[/^(?:copos?|copao|copinhos?)(?: (?:americano|grande|cheio)s?)?\b/,"copo"],[/^canecas?\b/,"caneca"],[/^tacas?\b/,"taca"],[/^(?:latinhas?|latas?)\b/,"lata"],[/^latao\b|^latoes\b/,"latao"],[/^(?:garrafinhas?|garrafas?)\b/,"garrafa"],[/^(?:caixinhas?|caixas?)\b/,"caixa"],
  [/^(?:fatias?|fatiazinhas?)\b/,"fatia"],[/^(?:pedacos?|pedacinhos?|pedacao|nacos?)\b/,"pedaco"],[/^pecas?\b/,"peca"],[/^rodelas?\b/,"rodela"],[/^postas?\b/,"posta"],[/^folhas?\b/,"folha"],[/^(?:unidades?|und?s?\.?)\b/,"un"],[/^(?:bifes?|files?)\b(?= de )/,"un"],[/^(?:pratos?|pratao|pratadas?)(?: cheios?| fundos?| rasos?)?\b/,"prato"],[/^(?:porcoes|porcao|porcaozinha)\b/,"porcao"],[/^pegadores\b|^pegador\b/,"pegador"],[/^(?:scoops?|escupes?|scups?)\b/,"scoop"],[/^doses?\b/,"dose"],[/^(?:punhados?|maozinhas?|mao cheia)\b/,"punhado"],[/^(?:pacotes?|pacotinhos?|sacos?|saquinhos?)\b/,"pacote"],[/^(?:potes?|potinhos?)\b/,"pote"],[/^(?:tigelas?|cumbucas?|bowls?)\b/,"tigela"],[/^bolas?\b/,"bola"],[/^cachos?\b/,"cacho"],[/^saches?\b/,"sache"],[/^barras?\b(?= de chocolate)/,"barra"],[/^quadradinhos?\b/,"quadradinho"],[/^(?:pontinhas?|pontas?)(?: de faca)?\b/,"ponta"],[/^fios?\b(?= de )/,"fio"],[/^jarras?\b/,"jarra"],[/^baldes?\b(?= de pip)/,"balde"]];
const PADRAO={colher:20,servir:45,cha:6,concha:100,xicara:150,copo:240,caneca:300,taca:150,lata:350,latao:473,garrafa:500,caixa:200,fatia:30,pedaco:50,peca:25,rodela:15,posta:120,folha:10,prato:300,porcao:150,pegador:90,scoop:30,dose:30,punhado:30,pacote:80,pote:170,tigela:300,bola:60,cacho:150,sache:7,barra:90,quadradinho:6,ponta:5,fio:5,jarra:1000,balde:100};
/* números por extenso viram algarismos: "duzentos e cinquenta gramas", "uma e meia" */
function algarismos(t){
  return t.replace(/(\d+)\s*\/\s*(\d+)/g,(_,a,b)=>+b?Math.round(a/b*100)/100:a).replace(/(\d),(\d)/g,"$1.$2").replace(/\b(cento|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|\w+[cz]ent[oa]s|quinhent[oa]s) e (?=(\w+))(?:(um|uma|dois|duas|tres|quatro|cinco|seis|sete|oito|nove|dez|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa)\b)/g,(m,a,_,b)=>NUMS[a]>NUMS[b]?String(NUMS[a]+NUMS[b]):m)
    .replace(/\b(\d+|uma?|dois|duas|tres|quatro|cinco|seis) ([a-z]+(?: de (?:sopa|cha|servir))?) e mei[oa]\b/g,(_,a,b)=>((NUMS[a]??+a)+.5)+" "+b)
    .replace(/\b(\d+|um|uma|dois|duas|tres|quatro|cinco|seis) e mei[oa]\b/g,(_,a)=>String((NUMS[a]??+a)+.5));
}
const VAZIO=/^(?:(?:eu|ja|hoje|agora|ontem|acabei de|acabo de|tambem|depois|entao|ai|e|mais|so|apenas|uns|umas|um pouco de|pouco de|bastante|de|do|da|dos|das|com|o|a|os|as|no|na|foi|foram|tinha|teve|comi|como|comendo|comer|bebi|beber|tomei|tomar|almocei|jantei|lanchei|belisquei|peguei|pedi|fiz|cerca de|mais ou menos|quase|aproximadamente)\b[ .:]*)+/;
const TAMANHO=[[/\b(?:bem )?(?:pequen[oa]s?|pequenininh[oa]s?|p)\b/,.7],[/\b(?:gigantes?|enormes?|familia|gg)\b/,1.6],[/\b(?:grandes?|grandao|cheio|cheia|caprichad[oa]|g)\b/,1.3],[/\b(?:medi[oa]s?|normal|normais|inteir[oa]s?|simples|m)\b/,1]];
/* palavras que não mudam a conta */
const NEUTRA=new Set("cozido cozida assado assada caseiro caseira feito feita natural gelado gelada quente fresco fresca temperado temperada refogado refogada cru crua picado picada fatiado fatiada delicioso delicioso normal simples comum dia almoco casa sem sal pouco oleo mesmo aquele aquela meu minha bem hoje tambem ontem noite manha tarde ali la air fryer airfryer na no da do de a o e com grelhado grelhada chapa alho oleo tradicional especial antarctica lata pet artesanal da completa completo so inteiro inteira".split(" ").map(umso));
/* uma letra trocada, sobrando, faltando ou fora de ordem */
function perto(a,b){
  if(a===b||b.startsWith(a)&&a.length>3)return true;if(a.length<5||Math.abs(a.length-b.length)>1)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x===y.slice(1)||x.slice(1)===y||x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2);
}
let vocab=null;
function corrige(w){
  if(w.length<4)return w;if(!vocab){vocab=new Set([...indice().m.keys()].flatMap(k=>k.split(" ")));for(const f of taco)for(const x of chave(f[0]).split(" "))if(x.length>3)vocab.add(x)}
  if(vocab.has(w)||NEUTRA.has(w))return w;for(const k of indice().m.keys())for(const x of k.split(" "))if(x.length>4&&(w.length>4||x.length===5)&&x[0]===w[0]&&perto(w,x))return x;return w;
}
/* um pedaço da frase vira um alimento */
function umItem(raw){
  let t=raw.replace(VAZIO,"").replace(/^[\s.:-]+|[\s.:-]+$/g,"");if(!t||/^sem /.test(t)||/^(?:\S+ )?(?:copos? de |garrafas? de )?agua(?: gelada| com gas)?$/.test(t))return{nada:1};
  t=t.replace(/^(\d+ )?(.+?),? (?:com |c\/ ?)?(\d+) (pecas?|unidades?|un|fatias?|pedacos?)$/,(x,a,b,c,d)=>+a>1?x:`${c} ${d} de ${b}`);
  let q=null,u=null,g=null,m;
  if(m=t.match(/(?:^|\s)(\d+(?:\.\d+)?|[a-z]+)\s*(kg|quilos?|kilos?|gramas?|gr?|ml|litros?|l)\b(?:\s+de\b)?/)){const n=NUMS[m[1]]??(+m[1]||null);if(n&&(/\d/.test(m[1])||NUMS[m[1]])){g=n*(/^(kg|quilo|kilo|l$|litro)/.test(m[2])?1000:1);t=(t.slice(0,m.index)+" "+t.slice(m.index+m[0].length)).trim()}}
  if(!g&&(m=t.match(/^(?:meio|1) (quilo|kg|litro)(?: de)?\b/))){g=/^meio/.test(m[0])?500:1000;t=t.slice(m[0].length).trim()}
  if(m=t.match(/^(\d+(?:\.\d+)?)\s*(?:x(?=\s+(?!(?:burg|salada|bacon|tudo|egg|frango|calabresa))))?\s*/)){q=+m[1];t=t.slice(m[0].length)}
  else if((m=t.match(/^([a-z]+)\b\s*/))&&NUMS[m[1]]!=null&&t.length>m[0].length){q=NUMS[m[1]];t=t.slice(m[0].length);if(m[1]==="duzia"||/^duzias? de/.test(t)&&(q*=12))t=t.replace(/^duzias?\s*/,"")}
  t=t.replace(/^(?:de|da|do)\s+/,"");
  for(const[r,k]of MEDIDA)if(m=t.match(r)){if(!t.slice(m[0].length).trim())break;u=k;t=t.slice(m[0].length);break}
  t=t.replace(/^[\s]*(?:(?:bem )?(?:cheias?|cheios?|rasas?|rasos?)\s+)?(?:de|da|do|com)?\s+/,"").trim();
  let f=1;const semTam=chave(t);let inteira=false;
  let c=semDe(semTam);for(const[r,x]of TAMANHO)if(r.test(c)){f=x;inteira=/inteir|grande|gigante|familia/.test(c);c=c.replace(r," ").replace(/\s+/g," ").trim();break}
  let exato=true;c=c.split(" ").map(w=>{const k=corrige(w);if(k!==w)exato=false;return k}).join(" ");const ix=indice(),fala=c.split(" ").filter(Boolean);if(!fala.length)return{nada:1};
  if(q>=40&&!u&&!g){g=q;q=null} /* "100 de arroz" são gramas */
  /* o que a pessoa cadastrou ou sempre come, com o mesmo nome */
  const L=lib(),meu=[...L.foods,...L.recipes].find(x=>semDe(chave(x.n))===c);if(meu)return monta(raw,[meu.n,meu.k,meu.p,meu.c||0,meu.l||0,meu.fi,meu.na,meu.su],null,q,u,g,1,true);
  /* a expressão mais longa que a lista conhece */
  let p=null,at=0,n=0;for(let len=Math.min(ix.max,fala.length);len&&!p;len--)for(let i=0;i+len<=fala.length;i++){const k=ix.m.get(fala.slice(i,i+len).join(" "));if(k){p=k;at=i;n=len;break}}
  if(/\b(?:marmita|marmitex|quentinha|executivo)\b/.test(c)&&p){p=ix.m.get("marmita");fala.length=n=at=0}
  /* a versão zero do mesmo refrigerante, suco, energético ou gelatina */
  if(p&&/\b(?:zero|diet|sem acucar)\b/.test(c)&&!/zero|sem açúcar/i.test(p.n)){const z=p.a.map(a=>ix.m.get(semDe(chave(a+" zero")))).find(Boolean);if(z){p=z;const w=new Set(["zero","diet","sem","acucar"]);for(let i=fala.length-1;i>=0;i--)if(w.has(fala[i])){fala.splice(i,1);if(i<at)at--}}}
  const sobra=p?[...fala.slice(0,at),...fala.slice(at+n)].join(" "):c;let resto=sobra;
  resto=resto.split(/\s+/).filter(w=>w&&!NEUTRA.has(w));
  if(p&&!resto.length)return monta(raw,valores(p),p,q,u,g,f,exato,inteira);
  const achado=typeof search==="function"?search(t,1)[0]:null,todas=achado&&chave(c).split(" ").filter(w=>w.length>3&&!NEUTRA.has(w)).every(w=>chave(achado[0]).split(" ").some(x=>perto(w,x)));
  if(achado&&todas)return monta(raw,achado,p,q,u,g,f,false,inteira);
  if(p)return monta(raw,valores(p),p,q,u,g,f,false,inteira);
  return{miss:raw.trim()};
}
/* quantos gramas são */
function monta(raw,food,p,q,u,g,f,certo,inteira){
  if(!food)return{miss:raw.trim()};const m=p?.m||{},hist=often().get(foodKey(food[0])),base=p?.g||UNITS[norm(food[0]).split(/\W/)[0].replace(/s$/,"")]?.[0]||100;let w,por=null;
  const pizza=p&&/^Pizza/.test(p.n);
  if(g){w=g*(q&&q<30?q:1);por=q>1?{u:"unidade",n:q,g}:null}
  else if(u){const one=m[u]??(u==="peca"||u==="pedaco"?m.fatia??m.un:null)??PADRAO[u]??base;w=(q??1)*one*(u==="un"||u==="copo"||u==="fatia"?f:1);por={u,n:q??1,g:one}}
  else if(q!=null){const one=m.un??base;w=q*one*(pizza?(f<1?.55:f>1.3?1.4:1):f);por={u:"un",n:q,g:one}}
  else if(pizza&&inteira){w=m.un*(f>1.3?1.4:1);por={u:"un",n:1,g:m.un}}
  else w=(hist?.c>1&&f===1?hist.g:base)*f;
  w=Math.max(1,Math.min(3000,Math.round(w)));
  return{it:{...scale(food,w),n:food[0].replace(/,?\s*\((?=.{12}).*$/,"").replace(/, [cs]\/ sal$/,"")},certo:certo&&w<2500,por,p};
}
/* a voz não põe vírgula: "arroz feijão batata e frango" vira uma comida por vez */
const LIGA_=/^(?:de|da|do|das|dos|com|sem|ao|a|na|no|em|tipo|sabor)$/,QTD_=/^(?:\d+(?:\.\d+)?(?:g|ml|kg|l)?|gramas?|g|ml|kg|colher(?:es)?|conchas?|fatias?|pedacos?|unidades?|copos?|xicaras?|escumadeiras?|porcao|porcoes|files?|pratos?|sopa|cheias?)$/;
/* "temaki salmão", "pastel queijo": o segundo é o recheio */
const LEVA_=/^(?:temakis?|sushis?|sashimis?|uramakis?|hossomakis?|niguiris?|pizzas?|esfihas?|esfirras?|pastel|pasteis|sanduiches?|lanches?|tapiocas?|omeletes?|crepes?|crepiocas?|tortas?|empadas?|empadinhas?|salgados?|wraps?|sopas?|risotos?|lasanhas?|caldos?|nhoques?|sorvetes?|sucos?|vitaminas?|chas?|bolos?|escondidinhos?|panquecas?|estrogonofes?|recheados?)$/;
function separa(q,ix){
  const w=q.trim().split(/\s+/).filter(Boolean),tem=a=>ix.m.has(semDe(chave(a.join(" "))));if(w.length<2||w.some(x=>x[0]==="@")||tem(w))return q;
  const s=[];let i=0,n=0;while(i<w.length){
    let j=i;if(!s.length||!LIGA_.test(w[i-1]))while(j<w.length-1&&(QTD_.test(w[j])||NUMS[w[j]]!=null||j>i&&w[j]==="de"))j++;
    let m=0;if(!(i&&(LIGA_.test(w[i-1])||j===i&&LEVA_.test(w[i-1])))&&w[j][0]!=="#"&&!LIGA_.test(w[j]))for(let k=Math.min(w.length,j+5);k>j;k--)if(!LIGA_.test(w[k-1])&&!w.slice(j,k).some(x=>x[0]==="#")&&tem(w.slice(j,k))){m=k;break}
    if(!m&&w[j][0]==="#"&&!(i&&LIGA_.test(w[i-1])))m=j+1;
    if(m){s.push(w.slice(i,m));n++;i=m}else{s.length?s.at(-1).push(w[i]):s.push([w[i]]);i++}}
  return n<2&&!(n&&s.length>1&&umItem(s[0].join(" ")).certo)?q:s.map(x=>x.join(" ")).join(" , ")}
/* a frase inteira: separa refeições, protege "café com leite" e corta o resto */
const HORA=[[/\b(?:no|pro|de|do|meu)?\s*cafe da manha\b(?:\s+(?:eu\s+)?(?:comi|tomei|foi))?|\bde manha(?: cedo)?\b/g,"cafe"],[/\b(?:no|pro|do|meu)\s+almoco\b|\balmocei\b|^almoco\b|\balmoco\s*[:,-]/g,"almoco"],[/\b(?:no|pro|do|meu)\s+(?:lanche|cafe) da tarde\b|\blanche da tarde\b|\bcafe da tarde\b|\ba tarde\b|\bno lanche\b|\blanchei\b/g,"lanche"],[/\b(?:no|na|pra|pro|do|da|meu|minha)\s+(?:jantar|janta|ceia)\b|\bjantei\b|\ba noite\b|^jantar?\b|\bjantar?\s*[:,-]/g,"janta"]];
function entende(texto){
  let t=algarismos(norm(texto).replace(/[()]/g," , ").replace(/[+;\n•·]/g," , ").replace(/\s+/g," ").trim());
  for(const[r,k]of HORA)t=t.replace(r,` , @${k} , `);
  t=t.replace(/\b(?:ao |no |a )?alho e oleo\b/g,"alho oleo").replace(/([a-z]{3,}) (\d+(?:\.\d+)?\s*(?:gramas?|g|ml|kg)) (?=[a-z]{3})/g,(m,a,b)=>/^(comi|tomei|bebi|foi|foram|com|mais|pesou|uns|umas)$/.test(a)?m:`${a} ${b} , `);
  if(/\bpizza/.test(t))t=t.replace(/[\s,]+(meia|metade) (?!pizza)/g," , $1 ");
  const ix=indice(),guard=[];
  for(const a of ix.junto){const words=a.split(" "),re=new RegExp("\\b"+words.map(w=>w==="com"||w==="e"?w:w+"(?:s|es)?").join("\\s+(?:(?:grande|media|pequena|inteira|gigante|broto)\\s+)?")+"\\b","g");t=t.replace(re,m=>{guard.push(m);return`#${guard.length-1}#`})}
  t=t.replace(/\be?strogono(?:ff?e?|v)\b/g,"estrogonofe").split(/(,| e | mais )/).map((q,i)=>i%2?q:separa(q,ix)).join("");
  let meal=null;const out=[],miss=[];let certo=true;
  const partes=t.split(/(\s*,\s*|\.\s+|\s+(?:e|mais|com|junto com|acompanhad[oa] de|tambem|depois)\s+)/);let antes=null;
  for(let n=0;n<partes.length;n+=2){let s=partes[n];const liga=(partes[n-1]||"").trim();
    s=s.replace(/#(\d+)#/g,(_,i)=>guard[i]).trim();if(!s)continue;if(s[0]==="@"){meal=s.slice(1);continue}
    /* "5 esfihas de carne e 2 de queijo": o segundo também é esfiha */
    const eco=antes&&antes.cabeca!=="pizza"&&s.match(/^(?:(\d+|[a-z]+) )?(?:de |da )?(.+)$/);if(eco&&(eco[1]?/^\d/.test(eco[1])||NUMS[eco[1]]!=null:0)&&ix.m.has(semDe(chave(antes.cabeca+" "+eco[2]))))s=`${eco[1]} ${antes.u?antes.u+" de ":""}${antes.cabeca} de ${eco[2]}`;
    /* "pizza, 3 fatias de calabresa e meia portuguesa" */
    const sabor=antes?.cabeca==="pizza"&&s.match(/^(\S+) (?:(fatias?|pedacos?) )?(?:de |da )?(.+)$/);if(sabor&&ix.m.has(semDe(chave("pizza "+sabor[3])))&&(+sabor[1]||NUMS[sabor[1]])){s=`${sabor[1]} ${sabor[2]?sabor[2]+" de ":""}pizza de ${sabor[3]}`;if(!antes.contada&&out.length)out.pop()}
    const r=umItem(s);if(r.nada)continue;if(r.miss){miss.push(r.miss);certo=false;continue}
    if(!r.certo)certo=false;
    /* "2 pães com mortadela": o recheio também é dobrado */
    if(liga==="com"&&antes?.pao>1&&!r.por&&r.it.g){const f=Math.min(6,antes.pao);for(const k of["g","k","p","c","l",...NUT])if(r.it[k]!=null)r.it[k]*=f}
    else antes=r.p?{cabeca:norm(r.p.n).split(/[ -]/)[0]==="x"?"x":norm(r.p.n).split(" ")[0],u:r.por&&["fatia","pedaco"].includes(r.por.u)?r.por.u:"",contada:!!r.por&&!(r.por.u==="un"&&r.por.n===1&&!sabor),pao:/^(Pão|Tapioca|Croissant)/.test(r.p.n)&&["un","fatia"].includes(r.por?.u)?r.por.n:0}:null;
    out.push({...r.it,...(meal?{meal}:{}),_p:r.p,_por:r.por});
  }
  if(out.some(i=>/^(X-|Hambúrguer|Lanche|Big Mac|Nuggets|Sanduíche, Hamb)/.test(i.n)))for(const i of out)if(i.n==="Batata cozida"){const p=PRATOS.find(p=>p.n==="Batata frita");Object.assign(i,scale(valores(p),i._por?.u==="un"?i._por.n*p.g:i.g),{n:p.n,_p:p})}
  return{out,miss,certo:certo&&out.length>0};
}
const limpa=l=>l.map(({_p,_por,...i})=>i);
parseLocal=t=>{const r=entende(t);return{...r,out:limpa(r.out)}};
