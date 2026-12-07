(() => {
  "use strict";

  // ---------------------------------------------------------------------------
  // CADASTRO CENTRALIZADO DE PRODUTOS — INFINITY SHOP SHOPEE
  // ---------------------------------------------------------------------------
const ITEMS_PER_PAGE = 8; // 2 fileiras completas de 4 cards por parte

  const PRODUCTS = [
    {
      id: 1,
      name: "Omeleteira Elétrica Agratto Mr Cheff Inox Dupla Prepara 2 Omeletes Sem Óleo Cuba Antiaderente 127V / 220V",
      description: "Prepara até 2 omeletes sem óleo com cuba antiaderente, acabamento em inox e opções 127V ou 220V.",
      image: "https://i.ibb.co/mFPnXBw8/br-11134207-820ll-mmc8h9uyaoee6b-1.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/8VAtJl2UlN",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 2,
      name: "Espelho Decorativo com LED de Mesa Redondo / Quadrado",
      description: "Espelho de mesa com iluminação LED integrada e design moderno nas opções redondo ou quadrado.",
      image: "https://i.ibb.co/yLCfdN6/br-11134207-81z1k-mi4dgxy1n8jl30.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/4qHay9eUd4",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 3,
      name: "Espremedor Elétrico Laranja Limão Frutas Fazer Sucos Recarregável Usb Cozinha",
      description: "Espremedor elétrico recarregável via USB para laranja, limão e frutas na preparação rápida de sucos.",
      image: "https://i.ibb.co/YsbmJMf/sg-11134201-8259f-msgkvfvn2sju02.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/2LaG3M3Ya7",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 4,
      name: "Cozedor De Ovos Elétrico 110V Para 7 Ovos Com Desligamento Automático Tampa Transparente Cozinha Saudável e Praticidade",
      description: "Prepara até 7 ovos em 110V com desligamento automático e tampa transparente para o dia a dia.",
      image: "https://i.ibb.co/8nFnpqVs/br-11134207-820lt-mok4fa2d7a4l37.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/5VXHpfa68q",
      badge: "",
      imperdivel: false
    },
    {
      id: 5,
      name: "Máquina Para Fazer Redonda/Coração/Donuts Waffles Em Forma Rosquinhas Pequena Portátil 350w Mini Elétrico110V e 220V",
      description: "Mini máquina elétrica portátil de 350W (110V e 220V) para preparar waffles, rosquinhas e donuts.",
      image: "https://i.ibb.co/JFdSXFVw/br-11134207-7r98o-mc25dypyo813f0.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/9zzhC8W3vU",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 6,
      name: "Kit Xicaras / Canecas Porcelana Rosa 120ml C/ Pires De Madeira Redondo Gratidão Spot",
      description: "Conjunto em porcelana rosa de 120ml com pires redondo de madeira e detalhe temático Gratidão.",
      image: "https://i.ibb.co/Rphdz4SS/br-11134207-820m1-mtqpv2xp7ev54a.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/5fqi2grIjq",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 7,
      name: "Nicho Porta Tempero com Gancho Para Cozinha Prateleira(13)",
      description: "Prateleira organizadora com gancho para manter temperos e utensílios sempre à mão na cozinha.",
      image: "https://i.ibb.co/ch9yMCL5/br-11134207-820mf-mnram0snjtogaa.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/8fUJcNF1bh",
      badge: "",
      imperdivel: false
    },
    {
      id: 8,
      name: "Kit de Nutrição Para Cabelos Cacheados - Meu Cacho Definido GLATTEN",
      description: "Kit de nutrição GLATTEN voltado para definição, maciez e cuidado dos cabelos cacheados.",
      image: "https://i.ibb.co/F474FshR/br-11134207-820lb-mqxq7kuj2lfp57.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/7pvCcy2BC5",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 9,
      name: "Jogo de Xícaras de Café com Pires de Madeira Coração Cantinho do Café Kit Presente Feminino",
      description: "Jogo de xícaras para café com pires de madeira em formato de coração, ideal para cantinho do café ou presente.",
      image: "https://i.ibb.co/r2NS8xk7/br-11134201-820lf-mqxa6g4hv9qf8b.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/1CLIj9wu5",
      badge: "",
      imperdivel: false
    },
    {
      id: 10,
      name: "Brinquedo Squishy Dumpling Bolinho Fidget Sensorial Antiestresse - Modelos Clássico, Glitter, Bolinhas e Led, de Gel",
      description: "Squishy sensorial antiestresse em formato de bolinho com opções clássico, glitter, bolinhas, gel e LED.",
      image: "https://i.ibb.co/r11Gn3s/br-11134207-820mg-mtlipl366olc4d.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/1BOIgyuMVQ",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 11,
      name: "POTE HERMETICO COM TAMPA E COLHER DE BAMBU PERSONALIZADO 410 ML PERSONALIZADO AÇUCAREIRO SALEIRO",
      description: "Pote hermético de 410ml com tampa e colher de bambu, ideal para armazenar açúcar, sal ou temperos com charme.",
      image: "https://i.ibb.co/fYkSdmKP/br-11134207-81z1k-mexna6t8akua7e.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/70M5f9JnZj",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 12,
      name: "Escova Elétrica Rotativa Para Limpeza 5 em 1 Sem Fio Recarregável Multiuso",
      description: "Escova elétrica rotativa 5 em 1 sem fio e recarregável para limpeza prática de cozinha, banheiro e superfícies.",
      image: "https://i.ibb.co/60nFLJLC/br-11134207-7r98o-m5a9amm17miac3.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/BVlWtc8Zo",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 13,
      name: "Garrafa 1200ml Térmica Estampa Floral Capinha Silicone Na Base + Tampa Para Canudo",
      description: "Garrafa térmica de 1200ml com estampa floral, capinha de silicone na base e tampa prática para canudo.",
      image: "https://i.ibb.co/chJ5fntN/br-11134201-820la-mqyn4d7l95ac0a.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/8pnjrkCuu6",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 14,
      name: "Espelho de vidro Oval 80x50 cm Borda Polida Lapidada com Led Banheiro Escritorio sala",
      description: "Espelho de vidro oval 80x50 cm com borda lapidada e iluminação LED para banheiro, sala ou escritório.",
      image: "https://i.ibb.co/cKfk236V/br-11134207-81ztc-mjbea0fkfwue8e.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/3LSnKw9rjr",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 15,
      name: "Porta Temperos Giratório 360 Graus 6, 9 ou 12 Potes de Vidro Organizador Cozinha Tampa Dosadora",
      description: "Organizador giratório 360° para cozinha com potes de vidro e tampa dosadora nas versões 6, 9 ou 12 potes.",
      image: "https://i.ibb.co/cKsYWxJf/br-11134207-820m3-ms4c1u5vebd0fe.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/114sYjL3nX",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 16,
      name: "Clareador de Virilha e Axila Creme Clareador Partes Intimas - Clear Beauty Original",
      description: "Creme clareador Clear Beauty desenvolvido para o cuidado e uniformização de virilha, axilas e partes íntimas.",
      image: "https://i.ibb.co/s966xKrK/br-11134207-820m4-mt40kup546py86.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/9zzhHRzxB6",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 17,
      name: "Kit Dupla Renovadores Faciais Kokeshi Pele Porcelana Olhos Gueixa",
      description: "Dupla de renovadores faciais Kokeshi Pele Porcelana e Olhos Gueixa para rotina de cuidados com o rosto.",
      image: "https://i.ibb.co/5WynQxXj/br-11134207-820lg-mv7qrwedl8n5f6.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/4B1uKq6Gs4",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 18,
      name: "Organizador Multifuncional de Maquiagem Giratório 3 Andares para Pincéis e Joias",
      description: "Organizador giratório de 3 andares para armazenar maquiagens, pincéis e joias com praticidade.",
      image: "https://i.ibb.co/dJ4h0ncM/sg-11134201-7rdws-mc2quo3b09ta82.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/5fqi7usTuE",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 19,
      name: "Escova Modeladora Térmica Profissional Display Digital Bivolt 230°C Com Cerdas Protetoras",
      description: "Escova modeladora térmica bivolt até 230°C com display digital e cerdas protetoras para modelar os fios.",
      image: "https://i.ibb.co/qLc3rRnP/sg-11134201-8261y-mmhz7kfues5e0f.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/6q2fWNfToJ",
      badge: "Oferta",
      imperdivel: false
    },
    {
      id: 20,
      name: "Hidratante Creme Facial Pele De Porcelana Kokeshi 30g Milagre do Arro",
      description: "Creme hidratante facial Kokeshi Pele de Porcelana 30g para hidratação e viço diário da pele.",
      image: "https://i.ibb.co/JFGN1W1w/br-11134207-820m6-mq3n8g0o1ama14.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/1BOIm43NBJ",
      badge: "",
      imperdivel: false
    },
    {
      id: 21,
      name: "Jogo Toalha de Banho 4 Peças 100% Algodão Grossa Felpuda Super Macia Excelente Absorção New Premier Habitat",
      description: "Jogo com 4 toalhas de banho 100% algodão, encorpadas, macias e com alta absorção da linha New Premier Habitat.",
      image: "https://i.ibb.co/gb5YSDyd/sg-11134201-82581-mr7bu143p9mqe3.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/30pwxW7i6m",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 22,
      name: "Organizador Prateleira Diamante Acrílico Porta Maquiagem Beleza linhas - Kaziva",
      description: "Organizador em acrílico estilo diamante da Kaziva para expor e guardar maquiagens e itens de beleza.",
      image: "https://i.ibb.co/1YLmWkvt/br-11134207-820m1-moe991hva9z909.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/AUvxtOTw0m",
      badge: "",
      imperdivel: false
    },
    {
      id: 23,
      name: "Escova de Drenagem Linfática para Rosto e Corpo, Ferramenta de Massagem Ergonômica, Adequada para Contornos da Pele, Rel",
      description: "Ferramenta de massagem ergonômica para drenagem linfática facial e corporal acompanhando os contornos da pele.",
      image: "https://i.ibb.co/ZzGq50TK/sg-11134201-82613-mlhytx779lhhfc.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/8KrTJlG1rZ",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 24,
      name: "Tonico Poderoso Crescimento Acelerado E Ação Antiquedas",
      description: "Tônico capilar formulado para auxiliar no fortalecimento dos fios, ação antiqueda e estímulo ao crescimento.",
      image: "https://i.ibb.co/Hp9DBSjb/br-11134207-820ld-mq6nay7g16o099.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/9fMquJ3iXB",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 25,
      name: "Espelho Redondo Decorativo Adnet Alça Couro Suporte 60cm Sala Quarto Banheiro",
      description: "Espelho redondo de 60cm com alça de couro e suporte para sala, quarto ou banheiro.",
      image: "https://i.ibb.co/zhjRp276/br-11134207-820lm-mlpbkz4x4xl360.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/9zzhPuuK7r",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 26,
      name: "Kit Canecas Xicaras Café Chá Porcelana Granilha Camurça 120ml Coração Relevo com Pires Madeira redondo",
      description: "Conjunto de canecas e xícaras de porcelana de 120ml com pires redondo em madeira.",
      image: "https://i.ibb.co/Xx4mGtS4/br-11134201-820m0-mtnm3ltct8g287.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/AKcXolrjsK",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 27,
      name: "Quadro Porta Retrato Família MDF 7 Fotos Decorativo Parede",
      description: "Porta-retrato decorativo em MDF para 7 fotos ideal para compor a parede.",
      image: "https://i.ibb.co/9m0r6g89/br-11134207-820m6-mpc5wenekidi3a.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/9zzhQOvoi1",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 28,
      name: "Kit 05 Escova Raquete Flex Escova Mágica e Polvo Massageador de Silicone Touca de Cetim Beauty Flash",
      description: "Kit com 5 itens para cuidados capilares: escovas, massageador em silicone e touca de cetim.",
      image: "https://i.ibb.co/mFvqwJgt/sg-11134201-822xr-mo8c5nfwkh6q4c.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/20xPtof72Z",
      badge: "Imperdível",
      imperdivel: true
    },
    {
      id: 29,
      name: "Massageador de Pescoço e Ombros Portátil 3D Com Calor Relaxante Massagem Profunda",
      description: "Massageador portátil com massagem 3D e função de calor para alívio na cervical e ombros.",
      image: "https://i.ibb.co/xtpSNBhq/br-11134207-820mb-mps6km6k5xc1fc.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/3VmDggEUjf",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 30,
      name: "Vestido Longo Com FORO e BOJO, Feminino Com manga Variados super confortáveis e leves qualidade e durabilidade",
      description: "Vestido longo feminino com forro, bojo e manga em modelos leves e confortáveis.",
      image: "https://i.ibb.co/5xRm6HYx/br-11134207-7r98o-mbaadmixtnrj1b.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/7fbmeUhjln",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 31,
      name: "Kit Skincare Vitamina C Clareador e Anti-idade - Dermachem",
      description: "Kit de cuidados faciais com vitamina C da Dermachem para uniformização e ação anti-idade.",
      image: "https://i.ibb.co/cK0y0MKQ/br-11134207-7r98o-mcb75movn84gc5.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/AUvy1nv3xZ",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 32,
      name: "Kit 2 Short Feminino Alfaiataria Social com dois Cinto Cintura Alta PROMOÇÃO",
      description: "Kit com 2 shorts femininos de alfaiataria de cintura alta acompanhados de cintos.",
      image: "https://i.ibb.co/1fy02Z49/br-11134207-81z1k-mfeu2yv3lz4759.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/1Lhj73Mefl",
      badge: "Promoção",
      imperdivel: false
    },
    {
      id: 33,
      name: "Kit 2 unidades Abajur La Finesse Cupula - Luminária Para Decoração Quarto e Sala",
      description: "Par de abajures com cúpula para iluminação aconchegante e decoração de quarto ou sala.",
      image: "https://i.ibb.co/FbdKB774/sg-11134201-8260p-mkcfopp4p5hc85.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/2LaGJF5yRZ",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 34,
      name: "Carregador Portátil Mini Power Bank 10000mAh Com 02 Saídas Tipo-C / Lightning",
      description: "Power bank compacto de 10000mAh com duas saídas compatíveis com Tipo-C e Lightning.",
      image: "https://i.ibb.co/S4QzN4jh/sg-11134201-81zvk-mik9ovwbhszk62.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/5VXI5So9QG",
      badge: "Imperdível",
      imperdivel: true
    },
    {
      id: 35,
      name: "Kit 20 Potes Herméticos 2,3litros 1,1litro 480ml Organização",
      description: "Conjunto com 20 potes herméticos de variados tamanhos para organizar despensa e geladeira.",
      image: "https://i.ibb.co/jZ46KcSM/br-11134207-820ld-mp8722qtssg1d3.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/4LLKka7mzu",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 36,
      name: "Conjunto Jogo Taça de Vidro Diamante Diamond Bico de Jaca Cristal 360ml Com 6 Peças Transparente Luxo Original Glass",
      description: "Jogo com 6 taças de vidro trabalhado de 360ml para servir bebidas com elegância.",
      image: "https://i.ibb.co/pBw9T0hL/sg-11134201-8258l-mticq63oo16v06.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/4qHbLjiMhF",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 37,
      name: "Suporte De Cabeça P/ Celular - Meudome",
      description: "Suporte de cabeça para celular da Meudome, prático para gravar em primeira pessoa ou apoiar o aparelho.",
      image: "https://i.ibb.co/wZjT9CkJ/br-11134207-820ma-msu4hn6eq8li0e.webp",
      price: "",
      promoPrice: "",
      category: "Tecnologia",
      affiliateLink: "https://s.shopee.com.br/gS2Qg36bh",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 38,
      name: "Organizador de Pia 3 em 1 em Aço Inox com Dispensador de Detergente e Suporte para Esponja",
      description: "Organizador de pia 3 em 1 em aço inox com dispensador de detergente e espaço para esponja.",
      image: "https://i.ibb.co/8L9HFH9T/br-11134207-820m5-mogwgauyccg0df.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/AUvy8ttJZ4",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 39,
      name: "Jogo De Panelas Induçao Antiaderente Cerâmica 10 Peças Ppg Pfoa Free Vanila Premium",
      description: "Conjunto de 10 peças com revestimento cerâmico antiaderente Vanilla Premium para indução e fogões.",
      image: "https://i.ibb.co/Gv8LxvzK/sg-11134201-821f4-mgn7gut3553e33.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/7AfWAsuNUU",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 40,
      name: "Vestido Envelope Alcinha Soltinho Costa Nua Sem Bojo Com Bicos e Decote Muito Lindo",
      description: "Vestido envelope de alcinha com caimento soltinho, costas nuas, sem bojo e acabamento com bicos.",
      image: "https://i.ibb.co/5xKtzfk9/br-11134207-7r98o-m8trywupg9hee8.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/7AfWAzDTH1",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 41,
      name: "Kit Meia Feminina Cano Curto Soquete Sapatilha Casual Macia 12 pares",
      description: "Kit com 12 pares de meias femininas curtas modelo soquete/sapatilha com toque macio para o dia a dia.",
      image: "https://i.ibb.co/Swr4TtmY/sg-11134201-824hx-mpzdgxo7fpxpea.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/4B1ubbqwMD",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 42,
      name: "Conjunto Cortador De Legumes 14/15/16 Em 1 Multifuncional Fatiador De Vegetais",
      description: "Cortador e fatiador multifuncional de legumes e vegetais com lâminas intercambiáveis para agilizar o preparo.",
      image: "https://i.ibb.co/NnFr49CH/br-11134207-7r98o-mau0bpvh8nm79c.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/2gD6oz1jih",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 43,
      name: "Mop Spray Fit Esfregao Para Limpeza da Casa Com Gatilho e Reservatorio Dispenser Para Agua Desinfetante",
      description: "Mop spray com gatilho e reservatório para água ou desinfetante, facilitando a limpeza diária do piso.",
      image: "https://i.ibb.co/N2QgwncV/br-11134207-81z1k-mhqrsi4rzls14f.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/AKcXxAsbfj",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 44,
      name: "Kit 7 Saquinhos Maternidade Organizador Mala Bebê 27 x 33 MALA/VIAGEM/ROUPA MOLHADA e SECA",
      description: "Kit com 7 organizadores 27x33 cm para mala de maternidade, viagem e separação de roupas secas e molhadas.",
      image: "https://i.ibb.co/DHV5QXs8/br-11134207-820ld-mra9nhri7tolf6.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/20xQ5uoSlW",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 45,
      name: "Carregador Portátil Mini Power Bank 10000mAh Com 02 Saídas Tipo-C / Lightning",
      description: "Carregador portátil compacto de 10000mAh com duas saídas para recarregar celulares em qualquer lugar.",
      image: "https://i.ibb.co/4v6J3js/br-11134207-81z1k-mf41ipxjrwg70d.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/LpC6waqzk",
      badge: "Oferta",
      imperdivel: false
    },
    {
      id: 46,
      name: "Tapete de Banheiro Antiderrapante Bolinha Macarrão Várias Cores",
      description: "Tapete de banheiro com base antiderrapante e superfície macia tipo macarrão em diversas cores.",
      image: "https://i.ibb.co/CpzKwD2Z/sg-11134201-22100-yg4ftmeqs8iv0a.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/8AY3RRQ7uy",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 47,
      name: "Mini Umidificador Difusor Aromatizador Egg Portátil Usb Led Aromatizador De Ambiente Purificador De Ar Casa Escritório",
      description: "Mini difusor e umidificador portátil formato egg via USB com iluminação LED para casa ou escritório.",
      image: "https://i.ibb.co/W4bDQ3JT/sg-11134201-825am-mr8dslz05zpd88.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/9V3R21vlCL",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 48,
      name: "Kit Máscaras Colágeno Trata Olheiras Adesivo Antirrugas Gel Pads Skin Care Tratamento Olhos",
      description: "Kit de máscaras em gel com colágeno para área dos olhos voltadas ao cuidado de olheiras e linhas finas.",
      image: "https://i.ibb.co/Ygpnz3G/br-11134207-81z1k-mgdru0cw579j9d.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/5LDs4SMwJc",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 49,
      name: "Babuche Infantil Sandálias Infantis Meninos Meninas Material EVA Sapatos infantis de desenho animado",
      description: "Babuche infantil em EVA leve e confortável com estampa de desenho animado para meninos e meninas.",
      image: "https://i.ibb.co/rRV3T23C/cn-11134207-7ras8-mb0tild2ykrw9a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/AUvyJTEZdr",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 50,
      name: "Óculos de Sol Race Esportivo Feminino Baixa Pace Premium Bike Corrida Running uv400",
      description: "Óculos esportivo feminino com proteção UV400, ideal para corrida, bike, treino ao ar livre e dia a dia.",
      image: "https://i.ibb.co/vCZZ0P7q/br-11134207-820ma-ms600pp5twqu4a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/9V3R7mNgLq",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 51,
      name: "Medicube PDRN Pink Peptide Serum 10ml 30ml / Ultra Light PDRN Pink Peptide Serum 30ml",
      description: "Sérum facial PDRN Pink Peptide da Medicube para auxiliar na vitalidade, hidratação e viço da pele.",
      image: "https://i.ibb.co/VpJqjsFV/sg-11134207-8259g-mrfasnpryjus9a.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/20xQC808Gw",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 52,
      name: "Poltrona Balanço Luxo Orgânica Boucle Bege ou Cinza com Puff para Sala Moderna",
      description: "Poltrona de balanço com design orgânico em boucle bege ou cinza acompanhada de puff para sala moderna.",
      image: "https://i.ibb.co/4n71VF3r/br-11134207-820me-mvqcjq4215hdfb.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/LpCDDbyEi",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 53,
      name: "Manta Cobertor Microfibra Casal Queen Super Quentinha Toque Macio Cereja Habitat",
      description: "Manta cobertor em microfibra casal queen com toque macio e aconchegante da linha Cereja Habitat.",
      image: "https://i.ibb.co/dsqt5xd9/br-11134201-820m1-mqxmwfekketj5a.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/80EdNqKEDl",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 54,
      name: "Caneca Misturadora Automática Elétrica USB Bateria Recarregável Mixer Café 380m",
      description: "Caneca misturadora automática de 380ml com bateria recarregável USB para misturar café ou bebidas com praticidade.",
      image: "https://i.ibb.co/YFcDh5Jy/br-11134207-81zts-mktlcixqn18h4e.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/6AmzCdRV21",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 55,
      name: "Copo Garrafa Térmica Grande Em Aço Inox Com Alça E Canudo Metal 1200ML",
      description: "Copo térmico de 1200ml em aço inox com alça e canudo metálico para manter bebidas na temperatura por mais tempo.",
      image: "https://i.ibb.co/q38X4x3W/br-11134207-7r98o-m72datd30p4gdb.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/9zzhlmNkaB",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 56,
      name: "Macaquinho Fitness Alcinha Costas Abertas Zero Transparencia",
      description: "Macaquinho fitness de alcinha com costas abertas e tecido encorpado com proposta zero transparência.",
      image: "https://i.ibb.co/ccM8KGzX/br-11134207-820lm-mmj2atq4ltdz52.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/8pnkO6GXvC",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 57,
      name: "24 Pcs LouçA De Aço InoxidáVel Colher De Sobremesa Dourada / Luxuoso",
      description: "Conjunto com 24 peças em aço inoxidável com acabamento dourado para compor a mesa com elegância.",
      image: "https://i.ibb.co/zWfZCJZJ/sg-11134201-8259k-muudruvyjuo9cf.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/70M6CoPlf8",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 58,
      name: "Medicube PDRN Pink Collagen Capsule Cream 55g",
      description: "Creme facial Medicube PDRN Pink Collagen Capsule 55g voltado para hidratação intensa e elasticidade da pele.",
      image: "https://i.ibb.co/GBhGS7r/sg-11134207-7rfhi-m9uzho0bllexc4.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/8fUKByhXFw",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 59,
      name: "CONJUNTO VALENTINA,💕CONJUNTO FEMININO,SHORTS E COLETE SOCIAL MODA 2026",
      description: "Conjunto feminino Valentina com shorts e colete social de caimento moderno para compor looks elegantes.",
      image: "https://i.ibb.co/ym6F75nd/br-11134207-81z1k-meqem9yfyqyr04.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/9AQan0lbT1",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 60,
      name: "Kit 5pçs Toalhas de Rosto de 45x60cm 100% Algodão - Coleção Jade",
      description: "Kit com 5 toalhas de rosto 45x60cm em 100% algodão da Coleção Jade, macias e absorventes.",
      image: "https://i.ibb.co/fzRMGk1M/br-11134207-820lt-mmjcdy97kbuofc.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/1qe03gvnjD",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 61,
      name: "Balança Digital De Vidro até 180Kg Portátil Corporal",
      description: "Balança digital corporal com plataforma de vidro temperado resistente e capacidade de até 180kg.",
      image: "https://i.ibb.co/3y4dwLfN/br-11134207-820l7-mr092rpnk5j87a.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/9pgICbXvsE",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 62,
      name: "Kit de relógio de versão mais recente 2026 com carregador de carregamento sem fio Bluetooth chamada relógio masculino fe",
      description: "Kit smartwatch com chamadas Bluetooth, carregamento sem fio e design moderno para o dia a dia.",
      image: "https://i.ibb.co/rGFr7hLV/cn-11134207-820l4-moxr9uk4naby22.webp",
      price: "",
      promoPrice: "",
      category: "Tecnologia",
      affiliateLink: "https://s.shopee.com.br/4qHcGILx0t",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 63,
      name: "Toalha Banhão Gigante E Rosto 100% Algodão Alta Absorção Toque Macio Aveludada Enxuga Bem Wave/Premier Habitat",
      description: "Toalha banhão e rosto 100% algodão com toque macio aveludado e excelente absorção da linha Wave/Premier Habitat.",
      image: "https://i.ibb.co/x8CbDNn2/br-11134207-820lm-mv3ffh8i3vghf8.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/7VINROOYB0",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 64,
      name: "Vestido Tomara que Caia Bojo Feminino Cropped Corset Tecido Premium",
      description: "Vestido feminino tomara que caia com bojo, modelagem estilo corset e tecido encorpado premium.",
      image: "https://i.ibb.co/84mXycDH/br-11134207-820ln-mtluyf812k8y18.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/907BEJAoSY",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 65,
      name: "Creme Depilatório de Coco Levin 50g, Não Irrita a Pele, Proporciona Depilação Semi-permanente Suave e sem Resíduos",
      description: "Creme depilatório de coco Levin 50g desenvolvido para uma depilação suave e prática sem agredir a pele.",
      image: "https://i.ibb.co/rftrrwkf/sg-11134201-823rd-mp4kvvpeiy9u27.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/60TZet2HTZ",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 66,
      name: "Kit 3 peças Cropped Canelado Algodão Manga Curta",
      description: "Kit com 3 blusas cropped de manga curta em malha canelada de algodão para looks casuais e versáteis.",
      image: "https://i.ibb.co/svFg1wB6/br-11134207-820le-mv3o7ov95ypsf3.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/5AuSfV1Kt5",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 67,
      name: "Caixa Organizadora Plástico 13 Divisórias Transparente Multiuso Tampa e Trava Pesca Remédios Costura",
      description: "Caixa organizadora transparente com 13 divisórias, tampa e trava para guardar acessórios, remédios ou costura.",
      image: "https://i.ibb.co/C5mS0TMm/br-11134207-81ztc-mjfx1m3yqt4x3c.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/7fbneHeAiS",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 68,
      name: "KIT 2 pijama americano feminino pijama feminino cirúrgico baby doll amamentação camisola gestante maternidade",
      description: "Kit com 2 pijamas femininos estilo americano com abertura frontal, ideal para conforto em casa, gestantes e pós-parto.",
      image: "https://i.ibb.co/SXwYq7tz/br-11134207-820ll-mqeb8lvr5ekh13.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/2LaHIiWtmJ",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 69,
      name: "Extratora Higienizadora Portátil Borrifa Esfrega e Extrai Sujeira Colchão Sofá W3 1450W Wap",
      description: "Extratora portátil WAP W3 de 1450W que borrifa, esfrega e extrai sujeira de sofás, colchões, tapetes e estofados.",
      image: "https://i.ibb.co/ZzVfpTSd/sg-11134201-7rbn7-lqeu1vzxvsrqba.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/30py62WKv5",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 70,
      name: "Conjunto Infantil Masculino De Verão - Camisa + Bermuda - Tamanho 2 Ao 12 Anos",
      description: "Conjunto infantil masculino de verão com camisa e bermuda confortável, disponível do tamanho 2 ao 12 anos.",
      image: "https://i.ibb.co/BVcvTBh5/br-11134207-820m1-mtgzc9pi8lc1d5.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/6VPqGZKqoG",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 71,
      name: "kit Coala Home Chá Branco",
      description: "Kit aromatizador e cuidados para ambientes Coala Home com fragrância suave de Chá Branco.",
      image: "https://i.ibb.co/q31rmdGH/br-11134207-81ztr-ml2ht5dwxpmr20.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/8KrUS1Ohx8",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 72,
      name: "Mangueira Saída de Água 3m Tanquinho Universal Drenagem Flexível Alta Resistência",
      description: "Mangueira flexível universal de 3 metros para saída e drenagem de água de tanquinhos e máquinas de lavar.",
      image: "https://i.ibb.co/kVsTNbWb/br-11134207-81z1k-mggj8dn398ucc6.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/40iVIIQLTi",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 73,
      name: "Bandeja Coletora de Água do Degelo para Geladeira Brastemp Consul Recipiente de Evaporação 326021045",
      description: "Bandeja coletora de água do degelo compatível com geladeiras Brastemp e Consul para reposição prática.",
      image: "https://i.ibb.co/4Z4j9W6F/br-11134207-820l9-mvz1stnknq4hf8.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/4fyC693ebk",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 74,
      name: "Kit Com 5 Botões Para Fogão Cooktop Fischer Envio Imediato",
      description: "Kit com 5 botões de reposição compatíveis com fogão cooktop Fischer com encaixe simples.",
      image: "https://i.ibb.co/9HVyxvVH/br-11134207-7r98o-m1rgfes21okqfb.webp",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/20xQvIdKtg",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 75,
      name: "ÓLEO NATURAL DE EUCALIPTO CONCENTRADO 2X500ML - REPELENTE DE AMBIENTE",
      description: "Kit com 2 frascos de 500ml de óleo natural de eucalipto concentrado para aromatizar e refrescar ambientes.",
      image: "https://i.ibb.co/r2NPp71B/br-11134207-7r98o-mcch23ssjd609d.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/9Kk1f0RtoG",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 76,
      name: "Melatonina com Triptofano 1000mg 60 Comprimidos Maracujá | Suplemento para Sono e Relaxamento",
      description: "Suplemento em comprimidos sabor maracujá combinando melatonina e triptofano para a rotina noturna.",
      image: "https://i.ibb.co/4Z1vhzYG/br-11134207-81ztc-mjnjos4cwiyq76.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/6q2ggUmSU4",
      badge: "Mais procurados",
      imperdivel: true
    },
    {
      id: 77,
      name: "Neurogenix Gotas 30ml - Melhore seu foco, memória e cognição - Fórmula Avançada",
      description: "Suplemento líquido em gotas de 30ml pensado para complementar a rotina diária de concentração.",
      image: "https://i.ibb.co/bj8ZsxLS/sg-11134201-8260d-mmgoa5lid81w96.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/LpCwe8mO8",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 78,
      name: "Cueca Boxer Masculina Algodão Nawes Confortável e Resistente com Elástico Largo",
      description: "Cueca boxer masculina em algodão macio com elástico largo confortável para o uso diário.",
      image: "https://i.ibb.co/2Y71PfVw/br-11134207-7r98o-ma0685kq26gp7a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/4LLLq1Q72W",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 79,
      name: "Camiseta Boston Estampada Casual Camisa Gola Redonda 100% Algodão Premium",
      description: "Camiseta masculina casual com estampa Boston, gola redonda e tecido 100% algodão confortável.",
      image: "https://i.ibb.co/pBCCcnhD/br-11134207-7r98o-m7yc37hbias10d.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/3B9OS3YQen",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 80,
      name: "Bota Masculino Coturno Bullgat Cano Médio Motoqueiro Da Moda",
      description: "Coturno masculino Bullgat de cano médio com visual robusto e versátil para pilotar ou compor looks casuais.",
      image: "https://i.ibb.co/8LcVC64d/br-11134207-820lm-mum1az2ewnb68a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/2BGrGWZIxh",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 81,
      name: "Sandália Chinelo Masculino Couro Sintético Anatômico Ortopédico MEGA CONFORTO",
      description: "Sandália masculina em couro sintético com palmilha anatômica macia voltada ao conforto ao caminhar.",
      image: "https://i.ibb.co/gbkrKQkS/br-11134207-7r98o-lveyvute8fxc11.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/80EeDTtyap",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 82,
      name: "Bota Masculina Com Elástico Botina Trabalho Dia A Dia Couro Sintético",
      description: "Botina masculina prática com elástico lateral e acabamento resistente para trabalho e uso diário.",
      image: "https://i.ibb.co/0j0LmGDp/br-11134207-7r98o-m8um85btbudt2c.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/1BOK59Vri3",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 83,
      name: "Coturno Masculino Bota Motociclista Motoboy Militar Cano Médio Tático",
      description: "Coturno masculino estilo tático de cano médio com solado firme para motociclistas, trabalho e dia a dia.",
      image: "https://i.ibb.co/nsBjHbL5/br-11134207-820me-mv644i99ep6r09.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/9pgIPJbDMR",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 84,
      name: "Kit 3 Pares Sapato Social Masculino Moda Evangélica Carteira E Cinto",
      description: "Kit completo com 3 pares de sapato social masculino acompanhados de carteira e cinto combinando.",
      image: "https://i.ibb.co/R469MYx3/dab1a17a64626b0712ca325673750d93.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/9Kk1oW51Et",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 85,
      name: "Mochila Hurley Masculina Escolar Viagem Notebook Laptop Grande Reforçada",
      description: "Mochila masculina Hurley grande e reforçada com compartimento espaçoso para notebook, escola e viagem.",
      image: "https://i.ibb.co/HTzVcyqM/br-11134207-7qukw-lj45bsw9prg51a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/3g5f52GQlz",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 86,
      name: "Mochila Bolsa Hurley Faculdade Escolar Viagem Esporte Reforçada",
      description: "Mochila Hurley versátil e reforçada ideal para faculdade, escola, esporte e deslocamentos diários.",
      image: "https://i.ibb.co/Rk3bfYHb/br-11134207-7r98o-lollgmm3q7rg1a.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/4Vem4ldCyM",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 87,
      name: "Mochila Hurley Masculina Grande Espaçosa Escolar Trabalho Reforçada",
      description: "Mochila Hurley masculina com amplo espaço interno e estrutura reforçada para escola, trabalho e rotina.",
      image: "https://i.ibb.co/KxcwNrP1/br-11134207-7r98o-lugfg4nksqqo68.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/8AY4RtSgYL",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 88,
      name: "Cabo HDMI 1,8m, 3m Metros 1.4 Gamer PC 1080p 240hz 4k 120hz 8k 60hz 10 Metros 5 Metros 1 Metro",
      description: "Cabo HDMI de alta velocidade disponível em vários tamanhos para TV, PC gamer, consoles e monitores.",
      image: "https://i.ibb.co/QvGSfYBJ/br-11134207-7r98o-md4n4ki04jle27.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/9zzidSTiKF",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 89,
      name: "Caminha Pet Super Macia – Conforto Máximo para o Descanso do Seu Cão | Lavável e Impermeável | P/M/G",
      description: "Caminha pet macia, lavável e com base impermeável disponível nos tamanhos P, M e G para o descanso do pet.",
      image: "https://i.ibb.co/LzZmVb4g/br-11134207-81ztc-mjbyf4u5gd8mcf.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/AAJ8tM14oH",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 90,
      name: "Mini Fotos Kit Personalizados Fotos Retrô Presente Cabe Celular",
      description: "Kit de mini fotos personalizadas estilo retrô, ideal para presentear ou colocar na capinha do celular.",
      image: "https://i.ibb.co/ccJYHThB/br-11134207-81ztc-mk3z995ph8u96a.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/4B1vksEVyF",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 91,
      name: "Kit Carregador De Pilhas E Pilhas Recarregáveis AA AAA Carregador de pilha bateria Recarregavies pilha Bateria de AAA/AA",
      description: "Kit completo com carregador e pilhas recarregáveis AA e AAA para controles, brinquedos e eletrônicos.",
      image: "https://i.ibb.co/4gwVYYTW/br-11134207-820lo-mrsqmtyuic5g0c.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/8pnlJYpagx",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 92,
      name: "WD VEST Biquíni Plus Size – Estilo, Conforto e Perfeito Caimento! 2025 XX297",
      description: "Biquíni Plus Size com modelagem confortável e ótimo caimento para praia, piscina e dias de sol.",
      image: "https://i.ibb.co/PZL0V3yv/br-11134207-7r98o-m6jpwxmo83zkde.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/2BGrNejbSl",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 93,
      name: "Coldre de Perna Tático - (Destro)",
      description: "Coldre de perna tático para destro com ajuste firme, presilhas reforçadas e acesso prático.",
      image: "https://i.ibb.co/Mxnf9zV0/br-11134207-81z1k-mge7hneuwzy863.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/LpDCOAV8z",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 94,
      name: "Peido Spray de Pum Pegadinha Super Forte - Zoação Garantida - Pegadinha - Trolagem Brincadeira",
      description: "Spray de pegadinha divertido para brincadeiras e trolagens entre amigos e festas.",
      image: "https://i.ibb.co/3ybD7Bg8/br-11134207-820la-mvngbxy9awhubb.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/BVn1Eqv7t",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 95,
      name: "Bola Antiestresse Giratória com Fidget Toy Sensorial Portátil para Relaxar Cores Variadas-Presente de Dia das Crianças",
      description: "Bola antiestresse giratória estilo fidget toy sensorial portátil em cores variadas para relaxar e brincar.",
      image: "https://i.ibb.co/Qj7tw8cx/sg-11134201-8257v-mtr5xttg0gle49.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/7fbnxAKfDY",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 96,
      name: "Kit 3/5/10/12/15 Pião Giroscópio Brinquedo Infantil Brincadeira Criança Lembrancinhas Presente",
      description: "Kit de piões giroscópios infantis coloridos, ideal para brincadeiras, lembranças de festa e presentes.",
      image: "https://i.ibb.co/0yHbd9gn/br-11134207-820l6-mtjmoe1jygoz4d.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/50b2mOIqyh",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 97,
      name: "Imã - Kit C/ 100 - Diversos Tamanhos - AERO",
      description: "Kit com 100 ímãs em diversos tamanhos para artesanato, projetos DIY, fixação e organização.",
      image: "https://i.ibb.co/m549FFVn/sg-11134201-8259q-mti4aqfwbfnsa6.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/LpDDtz4BQ",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 98,
      name: "Brinquedo Elástico Flexível Do Esqueleto 5 Pces/10 , Favores Da Festa De Halloween , Saco Goodie Aniversário Das Criança",
      description: "Kit de esqueletos elásticos flexíveis divertidos para lembrancinhas de festas, brincadeiras e decoração temática.",
      image: "https://i.ibb.co/v6YmxC7N/sg-11134201-8257t-mu8ohkdbtwcl64.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/60TZyZbMTY",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 99,
      name: "30pcs/50 Pcs/100pcs/ Argolas Para Chaveiro+30pcs/50 Pcs/100pcs/+Elo 8mm DIY",
      description: "Kit de argolas metálicas com elo de 8mm para montagem de chaveiros personalizados, lembrancinhas e artesanato.",
      image: "https://i.ibb.co/BHNPXbJF/br-11134207-820l6-mtmcmb0tzy0x65.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/7pvE9qoKsH",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 100,
      name: "GODNESSFO Mini Pingente De Luz Noturna , Chaveiro De Capacete Iluminado Versátil E Realista , Leve",
      description: "Mini chaveiro e pingente de capacete com luz LED integrada, leve, criativo e prático para bolsa ou chaves.",
      image: "https://i.ibb.co/354FzNF3/sg-11134201-8258h-msqzqf70qubm97.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/6fjGluimZY",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 101,
      name: "Rodo de Silicone Para Limpeza de Piso Vidros Com Gancho Secos e Molhados Uso Duplo Vassoura Mágica",
      description: "Rodo mágico de silicone para limpeza eficiente de pisos, vidros e superfícies secas ou molhadas com gancho para pendurar.",
      image: "https://i.ibb.co/5XJbSXGZ/sg-11134201-7rfho-m9apba83dk8986.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/6L6YszPCQZ",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 102,
      name: "MEGA HIDRATAÇÃO OURO MARROQUINO EFEITO TEIA | ANTIFRIZZ | ÓLEOS MILAGROSOS | FINA MARIA PROFESSIONAL",
      description: "Máscara capilar com efeito teia e óleos milagrosos da Fina Maria Professional para hidratação intensa e controle do frizz.",
      image: "https://i.ibb.co/TMjBG66n/sg-11134201-8259h-mvrwlketvcw589.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/AAJHS7HNyE",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 103,
      name: "Creatina Suplemento Monohidratada em Pó 100% Pura Importada - Soldiers Nutrition",
      description: "Creatina monohidratada 100% pura da Soldiers Nutrition em pó para suporte à força, desempenho e rotina de treinos.",
      image: "https://i.ibb.co/QFqYPdbG/br-11134207-820m9-mpwm1rqctatfc5.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/6fjPHlxUK6",
      badge: "Mais procurados",
      imperdivel: true
    },
    {
      id: 104,
      name: "Hidrabene Protetor Solar Clareador Facial 70 FPS",
      description: "Protetor solar facial Hidrabene com alta proteção FPS 70 e ação clareadora para uniformizar o tom da pele no dia a dia.",
      image: "https://i.ibb.co/vv39sF1V/br-11134207-820m1-mvp0dwbg6jgg0a.webp",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/6VPz5XRIyG",
      badge: "Novidades",
      imperdivel: false
    }
  ,
    {
      id: 105,
      name: "Tio Patinhas Segurando Sacos de Dinheiro 20cm Action Figure Colecionável e Presente",
      description: "Action figure colecionável do Tio Patinhas com 20cm segurando sacos de dinheiro, ideal para decoração e presente.",
      image: "https://i.ibb.co/PvfSyF98/br-11134207-7r98o-lt5w2tecwkz652.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/9KkBLqI94L",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 106,
      name: "Estatueta Gato Egípcio Bastet Deusa Fertilidade Gr. Egito Faraó - Branco ou Preto",
      description: "Estatueta decorativa do gato egípcio Bastet disponível nas cores branco ou preto para compor ambientes.",
      image: "https://i.ibb.co/0VtNBHhq/br-11134207-820m9-mtst436u5reqb1.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/3LSyCtudSS",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 107,
      name: "Bateria Eletrônica Musical 9 Pads 6 Drums 5 Metal 2 Pedais e 2 Baquetas",
      description: "Bateria eletrônica portátil com 9 pads, 2 pedais e 2 baquetas para treinar ritmo e tocar em qualquer lugar.",
      image: "https://i.ibb.co/6c5zdrXh/br-11134207-7r98o-ln6jrj8vvjzvdd.webp",
      price: "",
      promoPrice: "",
      category: "Eletrônicos",
      affiliateLink: "https://s.shopee.com.br/9pgRx2HpZ8",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 108,
      name: "Jogo Educativo Madeira Crescer Pega Pompom Montessori Pedagógico - Nig Brinquedos",
      description: "Jogo educativo Montessori em madeira da Nig Brinquedos para estimular coordenação motora, cores e aprendizado infantil.",
      image: "https://i.ibb.co/27XWHM4w/br-11134207-820m4-mw02ka5h4w02a8.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/5LE2arssdq",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 109,
      name: "Barbante Malu 8/4 Colorido Fio Tex 295 Linha Crochê Artesanato Tricô Algodão Escolha a Cor Criativo",
      description: "Barbante colorido de algodão Tex 295 para trabalhos manuais de crochê, tricô e artesanato criativo.",
      image: "https://i.ibb.co/dspPv0pn/br-11134207-820le-msbmixsdocue0c.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/2qWhcMMVvT",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 110,
      name: "Nissan Skyline GTR R34 Miniatura Colecionável",
      description: "Miniatura colecionável detalhada do clássico Nissan Skyline GT-R R34 para entusiastas e decoração.",
      image: "https://i.ibb.co/FbYWv3Vb/sg-11134201-821f8-mh14l6yhfbbi53.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/1W1K1z3ZUV",
      badge: "Mais procurados",
      imperdivel: true
    },
    {
      id: 111,
      name: "Barbante EuroRoma 600g Nº8 Ecológico para Crochê, Tricô, Artesanato - Cores",
      description: "Barbante ecológico EuroRoma 600g fio Nº8 macio e resistente para crochê, tricô, tapetes e artesanato.",
      image: "https://i.ibb.co/fY5XCpRf/br-11134207-820mh-mnu872r0gmx0bc.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/9pgRxNE5lU",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 112,
      name: "Chaveiro Tijolinho – Lembrancinha Ideal para Festas Infantis, Brindes ou Eventos Corporativos",
      description: "Chaveiro criativo em formato de tijolinho, ideal para lembrancinhas de festas infantis, brindes e eventos.",
      image: "https://i.ibb.co/yF20P2JR/br-11134207-7r98o-mdq2lzhjdolt5e.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/8VB4MzmLhu",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 113,
      name: "Fio Linha Amigurumi Círculo 125g 254m 100% Algodão Crochê",
      description: "Fio Amigurumi Círculo 125g (254m) 100% algodão mercerizado para crochê e confecção de bonecos.",
      image: "https://i.ibb.co/35wY47f3/images-1.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/3LSyDzTEdm",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 114,
      name: "Boneco Dobby Harry Potter 15cm – Impresso em 3D",
      description: "Boneco colecionável do Dobby (Harry Potter) com 15cm produzido em impressão 3D para fãs e decoração.",
      image: "https://i.ibb.co/4g5h4FJp/br-11134207-820lh-mmwnf94mwqgy36.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/6q2qOWiDTx",
      badge: "Destaque",
      imperdivel: true
    }
  ,
    {
      id: 115,
      name: "Camisola Sexy Feminina Feita de Malha Transparente com Renda Bordada 2CTG",
      description: "Camisola feminina delicada em malha transparente com detalhes em renda bordada para momentos especiais.",
      image: "https://i.ibb.co/dshTfCdj/sg-11134201-825as-mqcgpnmespvldf.webp",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/4VevdemLl7",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 116,
      name: "20 Cofrinhos Papelão 6x9,5cm para personalizar, Cofres e Cofrinho para Lembrancinhas",
      description: "Kit com 20 cofrinhos de papelão 6x9,5cm prontos para personalizar e usar como lembrancinhas de festas e eventos.",
      image: "https://i.ibb.co/994wBrCf/a05edc90ae438b59132fa40d0ae7b609.webp",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/AUw8nLhjUC",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 117,
      name: "Gaita Harmônica Blues Swan Em Dó C 20 Vozes Diatônica TOP",
      description: "Gaita harmônica diatônica Swan afinada em Dó (C) com 20 vozes, ideal para iniciantes e músicos de blues, folk e pop.",
      image: "https://i.ibb.co/LDHXkjGJ/f16f884eac19462439d7f1d7d69ca25d.webp",
      price: "",
      promoPrice: "",
      category: "Ofertas especiais",
      affiliateLink: "https://s.shopee.com.br/3B9Y43wLXc",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 118,
      name: "Escultura Casal Infinito Decorativa Minimalista | Estátua para Sala | Quarto | Aparador | Office | Presente Romântico",
      description: "Escultura decorativa minimalista de casal infinito para sala, quarto, aparador ou escritório, ótima opção de presente.",
      image: "https://i.ibb.co/qLCCBT1w/br-11134207-820lr-mtie4huz81duf7.webp",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/3B9Y4AKSVC",
      badge: "Destaque",
      imperdivel: false
    }
  ];


  const catalog = Array.isArray(PRODUCTS) ? PRODUCTS : [];
  const LOGO_FALLBACK = "https://i.ibb.co/rKqtxLmt/Log-tipo-Infinity-Shop-com-Shopee-removebg-preview.png";

  let activeCategory = "Todos os produtos";
  let searchQuery = "";
  let currentPage = 1;
  let imperdiveisTimer = null;
  let carouselStepFn = null;

  // ---------------------------------------------------------------------------
  // ANO ATUAL NO RODAPÉ
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------------------------------------------------------------------------
  // MENU MOBILE, BUSCA E CATEGORIAS
  // ---------------------------------------------------------------------------
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const mainNav = document.getElementById("mainNav");
  const openSearchBtn = document.getElementById("openSearchBtn");
  const headerSearchDrawer = document.getElementById("headerSearchDrawer");
  const headerSearchInput = document.getElementById("headerSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const catalogSearchInput = document.getElementById("catalogSearchInput");
  const categoryPills = document.querySelectorAll(".cat-pill");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  if (menuToggleBtn && mainNav) {
    menuToggleBtn.addEventListener("click", () => {
      const expanded = menuToggleBtn.getAttribute("aria-expanded") === "true";
      menuToggleBtn.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open", !expanded);
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("is-open");
      });
    });

    document.addEventListener("click", (e) => {
      if (
        mainNav.classList.contains("is-open") &&
        !mainNav.contains(e.target) &&
        !menuToggleBtn.contains(e.target)
      ) {
        menuToggleBtn.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("is-open");
      }
    });
  }

  if (openSearchBtn && headerSearchInput) {
    openSearchBtn.addEventListener("click", () => {
      if (headerSearchDrawer) {
        headerSearchDrawer.removeAttribute("hidden");
      }
      headerSearchInput.focus();
      if (searchQuery) {
        const vitrine = document.getElementById("vitrine-produtos");
        if (vitrine) {
          vitrine.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  function normalizeText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function syncSearchInputs(value, scrollToResults = false) {
    searchQuery = normalizeText(value);
    currentPage = 1;
    if (headerSearchInput && headerSearchInput.value !== value) {
      headerSearchInput.value = value;
    }
    if (catalogSearchInput && catalogSearchInput.value !== value) {
      catalogSearchInput.value = value;
    }
    renderCatalog(scrollToResults);
  }

  if (headerSearchInput) {
    headerSearchInput.addEventListener("input", (e) => {
      syncSearchInputs(e.target.value, false);
    });
    headerSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        headerSearchInput.blur();
        const vitrine = document.getElementById("vitrine-produtos");
        if (vitrine) {
          vitrine.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  }

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener("input", (e) => {
      syncSearchInputs(e.target.value, false);
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      syncSearchInputs("", false);
      if (headerSearchInput) headerSearchInput.focus();
    });
  }

  function resetAllFilters() {
    activeCategory = "Todos os produtos";
    searchQuery = "";
    currentPage = 1;
    if (headerSearchInput) headerSearchInput.value = "";
    if (catalogSearchInput) catalogSearchInput.value = "";
    categoryPills.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-category") === "Todos os produtos");
    });
    renderCatalog(false);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", resetAllFilters);
  }

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      categoryPills.forEach((btn) => btn.classList.remove("is-active"));
      pill.classList.add("is-active");
      activeCategory = pill.getAttribute("data-category") || "Todos os produtos";
      currentPage = 1;
      renderCatalog(false);
    });
  });

  // ---------------------------------------------------------------------------
  // RENDERIZAÇÃO DOS CARDS, CARROSSEL E PAGINAÇÃO DINÂMICA
  // ---------------------------------------------------------------------------
  function buildProductCard(item) {
    const hasPromo = Boolean(item.promoPrice && String(item.promoPrice).trim());
    const hasPrice = Boolean(item.price && String(item.price).trim());
    const rawLink = item.affiliateLink && String(item.affiliateLink).trim();
    const safeLink = rawLink && /^https?:\/\//i.test(rawLink) ? rawLink : "#";

    const priceHtml = hasPromo
      ? `
        <div class="product-price-box">
          ${hasPrice ? `<span class="price-old">${escapeHtml(item.price)}</span>` : ""}
          <strong class="price-current">${escapeHtml(item.promoPrice)}</strong>
        </div>
      `
      : hasPrice
        ? `
          <div class="product-price-box">
            <strong class="price-current">${escapeHtml(item.price)}</strong>
          </div>
        `
        : "";

    const badgeHtml = item.badge
      ? `<span class="product-tag-badge">${escapeHtml(item.badge)}</span>`
      : "";

    const imgHtml = item.image
      ? `<img src="${escapeAttr(item.image)}" alt="${escapeAttr(item.name || "Produto")}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${escapeAttr(LOGO_FALLBACK)}';" />`
      : "";

    return `
      <article class="product-card">
        <div class="product-thumb-wrap">
          ${badgeHtml}
          ${imgHtml}
        </div>
        <div class="product-content">
          <span class="product-category">${escapeHtml(item.category || "Geral")}</span>
          <h3 class="product-title">${escapeHtml(item.name || "")}</h3>
          ${item.description ? `<p class="product-desc">${escapeHtml(item.description)}</p>` : ""}
          ${priceHtml}
          <a
            href="${escapeAttr(safeLink)}"
            target="_blank"
            rel="noopener noreferrer"
            class="buy-now-btn"
          >
            COMPRAR AGORA NA SHOPEE
          </a>
        </div>
      </article>
    `;
  }

  function startImperdiveisCarousel(container, track) {
    if (imperdiveisTimer) {
      clearInterval(imperdiveisTimer);
      imperdiveisTimer = null;
    }

    let index = 0;

    const getVisibleCount = () => {
      if (window.innerWidth <= 560) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    };

    const updatePosition = () => {
      const cards = track.querySelectorAll(".product-card");
      if (!cards.length) return;

      const visible = getVisibleCount();
      const maxIndex = Math.max(0, cards.length - visible);
      if (index > maxIndex) {
        index = 0;
      }
      if (index < 0) {
        index = maxIndex;
      }

      const firstCard = cards[0];
      const gap = window.innerWidth <= 900 ? 14 : 20;
      const step = firstCard.getBoundingClientRect().width + gap;
      track.style.transform = `translateX(-${index * step}px)`;
    };

    const stepBy = (delta) => {
      const cards = track.querySelectorAll(".product-card");
      const visible = getVisibleCount();
      const maxIndex = Math.max(0, cards.length - visible);
      if (maxIndex === 0) return;

      if (delta > 0) {
        index = index >= maxIndex ? 0 : index + 1;
      } else {
        index = index <= 0 ? maxIndex : index - 1;
      }
      updatePosition();
    };

    const restartTimer = () => {
      if (imperdiveisTimer) clearInterval(imperdiveisTimer);
      imperdiveisTimer = setInterval(() => stepBy(1), 3500);
    };

    carouselStepFn = (delta) => {
      stepBy(delta);
      restartTimer();
    };

    restartTimer();

    if (!container.dataset.carouselBound) {
      container.dataset.carouselBound = "true";
      container.addEventListener("mouseenter", () => {
        if (imperdiveisTimer) clearInterval(imperdiveisTimer);
      });
      container.addEventListener("mouseleave", restartTimer);
      container.addEventListener("touchstart", () => {
        if (imperdiveisTimer) clearInterval(imperdiveisTimer);
      }, { passive: true });
      container.addEventListener("touchend", restartTimer, { passive: true });
      window.addEventListener("resize", updatePosition);
    }
  }

  const prevImperdivelBtn = document.getElementById("prevImperdivelBtn");
  const nextImperdivelBtn = document.getElementById("nextImperdivelBtn");

  if (prevImperdivelBtn) {
    prevImperdivelBtn.addEventListener("click", () => {
      if (typeof carouselStepFn === "function") carouselStepFn(-1);
    });
  }

  if (nextImperdivelBtn) {
    nextImperdivelBtn.addEventListener("click", () => {
      if (typeof carouselStepFn === "function") carouselStepFn(1);
    });
  }

  function renderImperdiveis() {
    const grid = document.getElementById("imperdiveisGrid");
    const countEl = document.getElementById("imperdiveisCount");
    const controlsEl = document.getElementById("imperdiveisControls");
    const sectionEl = document.getElementById("ofertas-imperdiveis");
    if (!grid || !countEl || !sectionEl) return;

    const imperdiveis = catalog.filter(
      (item) => Boolean(item.imperdivel) || normalizeText(item.badge) === "oferta"
    );

    countEl.textContent = `${imperdiveis.length} ${imperdiveis.length === 1 ? "item" : "itens"}`;

    if (!imperdiveis.length) {
      sectionEl.hidden = true;
      grid.innerHTML = "";
      return;
    }

    sectionEl.hidden = false;
    if (controlsEl) {
      controlsEl.hidden = imperdiveis.length <= 1;
    }
    grid.innerHTML = `<div class="imperdiveis-track">${imperdiveis.map(buildProductCard).join("")}</div>`;
    const track = grid.querySelector(".imperdiveis-track");
    if (track) {
      startImperdiveisCarousel(grid, track);
    }
  }

  function ensurePaginationContainer(grid) {
    let nav = document.getElementById("paginationBar");
    if (!nav) {
      nav = document.createElement("nav");
      nav.id = "paginationBar";
      nav.className = "pagination-bar";
      nav.setAttribute("aria-label", "Partes da vitrine");
      grid.insertAdjacentElement("afterend", nav);
    }
    return nav;
  }

  function renderPagination(grid, totalPages, shouldScroll) {
    const nav = ensurePaginationContainer(grid);

    if (totalPages <= 1) {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }

    nav.hidden = false;

    let buttonsHtml = "";
    for (let page = 1; page <= totalPages; page += 1) {
      const activeClass = page === currentPage ? " is-active" : "";
      buttonsHtml += `
        <button
          type="button"
          class="page-num-btn${activeClass}"
          data-page="${page}"
          aria-label="Ir para parte ${page}"
          ${page === currentPage ? 'aria-current="page"' : ""}
        >
          ${page}
        </button>
      `;
    }

    nav.innerHTML = `
      <span class="page-info">Parte ${currentPage} de ${totalPages}</span>
      <div class="page-buttons">${buttonsHtml}</div>
    `;

    nav.querySelectorAll(".page-num-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = Number(btn.getAttribute("data-page")) || 1;
        if (selected !== currentPage) {
          currentPage = selected;
          renderCatalog(true);
        }
      });
    });

    if (shouldScroll) {
      const vitrine = document.getElementById("vitrine-produtos");
      if (vitrine) {
        vitrine.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function renderCatalog(shouldScroll = false) {
    const grid = document.getElementById("productsGrid");
    const emptyState = document.getElementById("emptyState");
    const counterEl = document.getElementById("catalogCounter");
    if (!grid || !emptyState) return;

    const filtered = catalog.filter((item) => {
      const matchesCategory =
        activeCategory === "Todos os produtos" || item.category === activeCategory;
      const haystack = normalizeText(
        `${item.name || ""} ${item.description || ""} ${item.category || ""} ${item.badge || ""}`
      );
      const matchesQuery = !searchQuery || haystack.includes(searchQuery);
      return matchesCategory && matchesQuery;
    });

    if (counterEl) {
      const isFiltered = activeCategory !== "Todos os produtos" || Boolean(searchQuery);
      counterEl.textContent = isFiltered
        ? `${filtered.length} ${filtered.length === 1 ? "resultado encontrado" : "resultados encontrados"}`
        : `${catalog.length} ${catalog.length === 1 ? "produto novo e selecionado" : "produtos novos e selecionados"}`;
    }

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    if (currentPage > totalPages) {
      currentPage = 1;
    }

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageItems = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    grid.innerHTML = pageItems.map(buildProductCard).join("");
    emptyState.hidden = pageItems.length > 0;
    renderPagination(grid, filtered.length > 0 ? totalPages : 0, shouldScroll);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, "&quot;");
  }

  renderImperdiveis();
  renderCatalog(false);
})();
