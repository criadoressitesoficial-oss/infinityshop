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
      image: "./produto1.jpg",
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
      image: "./produto2.jpg",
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
      image: "./produto3.jpg",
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
      image: "./produto4.jpg",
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
      image: "./produto5.jpg",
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
      image: "./produto6.jpg",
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
      image: "./produto7.jpg",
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
      image: "./produto8.jpg",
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
      image: "./produto9.jpg",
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
      image: "./produto10.jpg",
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
      image: "./produto11.jpg",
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
      image: "./produto12.jpg",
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
      image: "./produto13.jpg",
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
      image: "./produto14.jpg",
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
      image: "./produto15.jpg",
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
      image: "./produto16.jpg",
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
      image: "./produto17.jpg",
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
      image: "./produto18.jpg",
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
      image: "./produto19.jpg",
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
      image: "./produto20.jpg",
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
      image: "./produto21.jpg",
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
      image: "./produto22.jpg",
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
      image: "./produto23.jpg",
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
      image: "./produto24.jpg",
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
      image: "./produto25.jpg",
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
      image: "./produto26.jpg",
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
      image: "./produto27.jpg",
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
      image: "./produto28.jpg",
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
      image: "./produto29.jpg",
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
      image: "./produto30.jpg",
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
      image: "./produto31.jpg",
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
      image: "./produto32.jpg",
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
      image: "./produto33.jpg",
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
      image: "./produto34.jpg",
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
      image: "./produto35.jpg",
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
      image: "./produto36.jpg",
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
      image: "./produto37.jpg",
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
      image: "./produto38.jpg",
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
      image: "./produto39.jpg",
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
      image: "./produto40.jpg",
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
      image: "./produto41.jpg",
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
      image: "./produto42.jpg",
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
      image: "./produto43.jpg",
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
      image: "./produto44.jpg",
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
      image: "./produto45.jpg",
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
      image: "./produto46.jpg",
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
      image: "./produto47.jpg",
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
      image: "./produto48.jpg",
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
      image: "./produto49.jpg",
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
      image: "./produto50.jpg",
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
      image: "./produto51.jpg",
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
      image: "./produto52.jpg",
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
      image: "./produto53.jpg",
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
      image: "./produto54.jpg",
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
      image: "./produto55.jpg",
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
      image: "./produto56.jpg",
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
      image: "./produto57.jpg",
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
      image: "./produto58.jpg",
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
      image: "./produto59.jpg",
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
      image: "./produto60.jpg",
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
      image: "./produto61.jpg",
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
      image: "./produto62.jpg",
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
      image: "./produto63.jpg",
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
      image: "./produto64.jpg",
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
      image: "./produto65.jpg",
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
      image: "./produto66.jpg",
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
      image: "./produto67.jpg",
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
      image: "./produto68.jpg",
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
      image: "./produto69.jpg",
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
      image: "./produto70.jpg",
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
      image: "./produto71.jpg",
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
      image: "./produto72.jpg",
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
      image: "./produto73.jpg",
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
      image: "./produto74.jpg",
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
      image: "./produto75.jpg",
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
      image: "./produto76.jpg",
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
      image: "./produto77.jpg",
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
      image: "./produto78.jpg",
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
      image: "./produto79.jpg",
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
      image: "./produto80.jpg",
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
      image: "./produto81.jpg",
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
      image: "./produto82.jpg",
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
      image: "./produto83.jpg",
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
      image: "./produto84.jpg",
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
      image: "./produto85.jpg",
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
      image: "./produto86.jpg",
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
      image: "./produto87.jpg",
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
      image: "./produto88.jpg",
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
      image: "./produto89.jpg",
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
      image: "./produto90.jpg",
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
      image: "./produto91.jpg",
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
      image: "./produto92.jpg",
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
      image: "./produto93.jpg",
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
      image: "./produto94.jpg",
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
      image: "./produto95.jpg",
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
      image: "./produto96.jpg",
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
      image: "./produto97.jpg",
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
      image: "./produto98.jpg",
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
      image: "./produto99.jpg",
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
      image: "./produto100.jpg",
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
      image: "./produto101.jpg",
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
      image: "./produto102.jpg",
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
      image: "./produto103.jpg",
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
      image: "./produto104.jpg",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/6VPz5XRIyG",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 105,
      name: "Tio Patinhas Segurando Sacos de Dinheiro 20cm Action Figure Colecionável e Presente",
      description: "Action figure colecionável do Tio Patinhas com 20cm segurando sacos de dinheiro, ideal para decoração e presente.",
      image: "./produto105.jpg",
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
      image: "./produto106.jpg",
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
      image: "./produto107.jpg",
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
      image: "./produto108.jpg",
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
      image: "./produto109.jpg",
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
      image: "./produto110.jpg",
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
      image: "./produto111.jpg",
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
      image: "./produto112.jpg",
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
      image: "./produto113.jpg",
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
      image: "./produto114.jpg",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/6q2qOWiDTx",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 115,
      name: "Jogo de Panelas Antiaderente Teflon Lisboa 10 Pçs Panela de Pressão Fechamento Externo",
      description: "Conjunto Lisboa com 10 peças em revestimento antiaderente Teflon, incluindo panela de pressão com fechamento externo para mais segurança e praticidade na cozinha.",
      image: "./produto115.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/4fylCBE4J7",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 116,
      name: "Kit 10 Peças Jogo de Panelas Conjunto com Panela de Pressão 4,5 litros Leiteira e Talhares Alumínio Extra Forte",
      description: "Kit completo em alumínio extra forte com 10 peças, incluindo panela de pressão de 4,5L, leiteira e talheres para o dia a dia.",
      image: "./produto116.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/1qeZonKMUB",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 117,
      name: "Jogo De Panelas 10 Peças Antiaderente Conjunto Frigideira Fervedor tampa de vidro Cor Coffee Cappuccino Kit Talheres",
      description: "Conjunto antiaderente de 10 peças na cor Coffee Cappuccino com frigideira, fervedor, tampas de vidro e kit de talheres.",
      image: "./produto117.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/6fjpwdCNKn",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 118,
      name: "Jogo De Panelas 10 Peças Antiaderente Conjunto com Tampas de Vidro e Kit de Utensílios Marfim",
      description: "Jogo de panelas antiaderente de 10 peças na cor marfim com tampas de vidro e kit de utensílios para equipar a cozinha com elegância.",
      image: "./produto118.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/9ARAvU9BIT",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 119,
      name: "Conjuntos de Panelas Antiaderente, 8, 10 ou 11 Peças, Escolha seu kit",
      description: "Conjunto de panelas antiaderentes disponível em versões de 8, 10 ou 11 peças para escolher o kit ideal para sua rotina.",
      image: "./produto119.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/4VfLMy8DIf",
      badge: "Mais procurados",
      imperdivel: true
    },
        {
      id: 120,
      name: "Relógio Inteligente Para Homens Mulheres Esporte À Prova Dwaterproof Água Fitness Bluetooth Digital Smartwatch iOS Android",
      description: "Smartwatch esportivo resistente à água com monitoramento fitness e conexão Bluetooth compatível com iOS e Android.",
      image: "./produto120.jpg",
      price: "",
      promoPrice: "",
      category: "Tecnologia",
      affiliateLink: "https://s.shopee.com.br/5qAk3CLdkJ",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 121,
      name: "Novo Kit de Brilho para Lábios New Water Glos, 3 Peças, Hidratante de Longa Duração, Bálsamo para Lábios, Reparo",
      description: "Kit com 3 glosses hidratantes New Water Gloss de longa duração que dão brilho intenso e ajudam no cuidado dos lábios.",
      image: "./produto121.jpg",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/3VmpHF02fA",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 122,
      name: "Unidades de Marmitas PotesTravas Laterais hermeticas - Livres de BPA Alimentos organiza congelador - KAZIVA",
      description: "Potes herméticos livres de BPA com travas laterais seguras da Kaziva para marmitas e organização de geladeira ou freezer.",
      image: "./produto122.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/8Ks52J7rJG",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 123,
      name: "Kit 4 Xícara/Caneca 120ml Café Capivara Chá Presente Divertido",
      description: "Kit com 4 xícaras de 120ml com estampa temática de capivara, ideal para café, chá e presentes criativos.",
      image: "./produto123.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/8VBVEivjay",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 124,
      name: "Kit Churrasco 9 peças Personalizado Estojo Tábua Faca Garfo Nome Time Logo",
      description: "Kit churrasco completo com 9 peças em estojo e opção de personalização com nome, time ou logo.",
      image: "./produto124.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/60UAGBpxJK",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 125,
      name: "Kit Tabua De Carnes para Churrasco Rustica Com Gaveta E Garras Urso Tridente",
      description: "Tábua rústica para churrasco equipada com gaveta coletora, garras de urso e tridente para servir cortes com praticidade.",
      image: "./produto125.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/2gDiI99QPj",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 126,
      name: "Frigideira Antiaderente de Alumínio Revestimento Cerâmico Premium Funda Cabo Madeira Não Gruda",
      description: "Frigideira funda em alumínio com revestimento cerâmico antiaderente e cabo estilo madeira para preparar receitas sem grudar.",
      image: "./produto126.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/AKd9QHWhzT",
      badge: "Mais procurados",
      imperdivel: false
    },
    {
      id: 127,
      name: "Kit 7 Potes Hermético 3 Tamanhos Acrílico Armazenar Alimento vedação praticidade organização",
      description: "Kit com 7 potes herméticos em acrílico distribuídos em 3 tamanhos com vedação eficiente para organizar mantimentos.",
      image: "./produto127.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/1LiKk81tya",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 128,
      name: "Garrafa Inox Térmica Com Capinha Protetora De Silicone Antiderrapante",
      description: "Garrafa térmica em aço inox com capinha protetora de silicone antiderrapante para manter sua bebida na temperatura ideal.",
      image: "./produto128.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/3g6FWgdlTS",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 129,
      name: "Kit 20 Tela Ralo Protetora Filtro Adesivo Para Ralo Banheiro Cozinha Quintal Coletor De Cabelo Ant Inseto",
      description: "Kit com 20 telas adesivas descartáveis para ralo que retêm cabelos, evitam entupimentos e bloqueiam a passagem de insetos.",
      image: "./produto129.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/A00JR5HZzl",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 130,
      name: "Caminha Redonda, com almofada de coração Rosa Cama Pet Londres Fresquinha Gato",
      description: "Caminha pet redonda macia acompanhada de almofada de coração rosa para o conforto e descanso de cães e gatos.",
      image: "./produto130.jpg",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/5qAkTV0HPV",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 131,
      name: "Máscara Facial 3 em 1 com Efeito Clareador + Ácido Hialurônico 90g - Clear Beuaty",
      description: "Máscara facial 3 em 1 Clear Beauty de 90g com ácido hialurônico para hidratação, uniformização e cuidado diário da pele.",
      image: "./produto131.jpg",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/2BHS6ovR86",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 132,
      name: "Lixeira Sensor Movimento Automático Inteligente Recarregavel Toque Cesto Lixo Casa 12/17Litros e Lixeira de Pilha AA 20L",
      description: "Lixeira inteligente com abertura automática por sensor de movimento e toque, disponível em opções recarregáveis ou à pilha.",
      image: "./produto132.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/2qX8u6I13Q",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 133,
      name: "Centrífuga de Salada 3L Manual Secagem Rápida Sem Esforço Ideal para Folhas e Hortaliças Cozinha",
      description: "Centrífuga manual de 3 litros para secar folhas, verduras e hortaliças com rapidez e praticidade na cozinha.",
      image: "./produto133.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/1LiL7Q8Znw",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 134,
      name: "Macacao Feminino Decotado Alcinha 2 Fendas Pantalona",
      description: "Macacão feminino modelo pantalona com decote, alcinhas e duas fendas laterais para um visual leve e elegante.",
      image: "./produto134.jpg",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/AAJjdjdKQh",
      badge: "Destaque",
      imperdivel: false
    },
    {
      id: 135,
      name: "Kit Wella Invigo Nutri Enrich (3 Produtos) Original",
      description: "Kit capilar original Wella Professionals Invigo Nutri-Enrich com 3 produtos para nutrição profunda, brilho e maciez.",
      image: "./produto135.jpg",
      price: "",
      promoPrice: "",
      category: "Beleza",
      affiliateLink: "https://s.shopee.com.br/8AYfG90S7v",
      badge: "Mais procurados",
      imperdivel: true
    },
    {
      id: 136,
      name: "Pano Multiuso Perfex Inoven 600 Panos Rolo Bobina 240m 20x40cm Alta Absorção Profissional",
      description: "Bobina econômica Inoven com 600 panos multiuso picotados (20x40cm) de alta absorção para limpeza doméstica ou profissional.",
      image: "./produto136.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/8VBVeoFdi2",
      badge: "Achadinho",
      imperdivel: false
    },
    {
      id: 137,
      name: "Pote Vidro Âmbar Hermético Decor Afeto Coração",
      description: "Pote decorativo em vidro âmbar com fechamento hermético e detalhe de coração para organizar e decorar com charme.",
      image: "./produto137.jpg",
      price: "",
      promoPrice: "",
      category: "Casa e decoração",
      affiliateLink: "https://s.shopee.com.br/7KzYGnLBFx",
      badge: "Novidades",
      imperdivel: false
    },
    {
      id: 138,
      name: "Tábua De Corte 304 Aço Inoxidável Antibacteriana À Prova De Mofo 46 cm tábua de cozinha",
      description: "Tábua de corte de 46cm em aço inoxidável 304 higiênica, resistente, fácil de lavar e à prova de mofo.",
      image: "./produto138.jpg",
      price: "",
      promoPrice: "",
      category: "Cozinha",
      affiliateLink: "https://s.shopee.com.br/2VuIdICxjC",
      badge: "Destaque",
      imperdivel: true
    },
    {
      id: 139,
      name: "Tênis de Corrida Ultraleves Profissionais com Placa de Carbono na Sola Completa para Maratona, Masculinos e Femininos SO",
      description: "Tênis esportivo ultraleve unissex com placa de carbono na sola para treinos de velocidade, rodagem e corridas.",
      image: "./produto139.jpg",
      price: "",
      promoPrice: "",
      category: "Moda e acessórios",
      affiliateLink: "https://s.shopee.com.br/4fynDkoGTy",
      badge: "Oferta",
      imperdivel: true
    },
    {
      id: 140,
      name: "Mop Giratório 360 Cabo 150cm Inox Com Rodas Balde Centrífuga Esfregão Spin Limpeza Porcelanato",
      description: "Mop giratório 360° com cabo inox de 150cm e balde centrífuga com rodinhas para limpeza prática de pisos e porcelanatos.",
      image: "./produto140.jpg",
      price: "",
      promoPrice: "",
      category: "Utilidades domésticas",
      affiliateLink: "https://s.shopee.com.br/4fynDphqSJ",
      badge: "Mais procurados",
      imperdivel: true
    }

  ];

  const catalog = Array.isArray(PRODUCTS) ? PRODUCTS : [];
  const LOGO_CANDIDATES = [
    "./logo.jpg",
    "./logo.png",
    "./logo.webp",
    "./favicon.jpg",
    "./favicon.png",
    "./imagem-logo.jpg",
    "./banner.jpg"
  ];
  const LOGO_FALLBACK = "./banner.jpg";

  let activeCategory = "Todos os produtos";
  let searchQuery = "";
  let currentPage = 1;
  let imperdiveisTimer = null;
  let carouselStepFn = null;

  // ---------------------------------------------------------------------------
  // DETECÇÃO AUTOMÁTICA DA LOGO NOS ARQUIVOS DA PASTA
  // ---------------------------------------------------------------------------
  function aplicarLogoValida(src) {
    const cacheBustSrc = src.includes("?") ? src : `${src}?v=2`;
    document.querySelectorAll("[data-logo-img]").forEach((img) => {
      if (img.getAttribute("src") !== src) {
        img.setAttribute("src", src);
      }
    });
    ["siteFavicon", "siteShortcutIcon", "siteAppleIcon"].forEach((id) => {
      const link = document.getElementById(id);
      if (link) {
        link.setAttribute("href", cacheBustSrc);
      }
    });
  }

  function resolverLogoAutomatica() {
    const imgs = Array.from(document.querySelectorAll("[data-logo-img]"));
    if (!imgs.length) return;

    const testarCandidato = (index) => {
      if (index >= LOGO_CANDIDATES.length) {
        aplicarLogoValida(LOGO_FALLBACK);
        return;
      }

      const candidato = LOGO_CANDIDATES[index];
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0) {
          aplicarLogoValida(candidato);
        } else {
          testarCandidato(index + 1);
        }
      };
      probe.onerror = () => {
        testarCandidato(index + 1);
      };
      probe.src = candidato;
    };

    testarCandidato(0);
  }

  resolverLogoAutomatica();

  // ---------------------------------------------------------------------------
  // ANO ATUAL NO RODAPÉ
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------------------------------------------------------------------------
  // RETORNO AO TOPO COM ATUALIZAÇÃO AO CLICAR NA LOGO OU NO BANNER
  // ---------------------------------------------------------------------------
  const voltarInicioAtualizando = (event) => {
    event.preventDefault();
    const urlLimpa = `${window.location.origin}${window.location.pathname}#topo`;
    window.location.replace(urlLimpa);
    window.location.reload();
  };

  [".brand-link", ".logo-circle-box", ".banner-box", ".banner-img"].forEach((seletor) => {
    document.querySelectorAll(seletor).forEach((elemento) => {
      elemento.addEventListener("click", voltarInicioAtualizando);
    });
  });

  // ---------------------------------------------------------------------------
  // MODAL DE ZOOM DO PRODUTO AO CLICAR NA IMAGEM OU NO CONTEÚDO DO CARD
  // ---------------------------------------------------------------------------
  const modal = document.getElementById("productZoomModal");
  const backdrop = document.getElementById("zoomModalBackdrop");
  const closeBtn = document.getElementById("zoomModalClose");
  const zoomImg = document.getElementById("zoomModalImg");
  const zoomCategory = document.getElementById("zoomModalCategory");
  const zoomTitle = document.getElementById("zoomModalTitle");
  const zoomDesc = document.getElementById("zoomModalDesc");
  const zoomBuyBtn = document.getElementById("zoomModalBuyBtn");

  if (modal && zoomImg && zoomBuyBtn) {
    const abrirZoomDoCard = (card) => {
      const imgEl = card.querySelector(".product-thumb-wrap img") || card.querySelector("img");
      const catEl = card.querySelector(".product-category");
      const titleEl = card.querySelector(".product-title");
      const descEl = card.querySelector(".product-desc");
      const buyEl = card.querySelector(".buy-now-btn");

      zoomImg.src = imgEl ? imgEl.currentSrc || imgEl.src : "";
      zoomImg.alt = imgEl ? imgEl.alt || (titleEl ? titleEl.textContent.trim() : "") : "";
      if (zoomCategory) zoomCategory.textContent = catEl ? catEl.textContent.trim() : "";
      if (zoomTitle) zoomTitle.textContent = titleEl ? titleEl.textContent.trim() : "";
      if (zoomDesc) zoomDesc.textContent = descEl ? descEl.textContent.trim() : "";

      if (buyEl) {
        zoomBuyBtn.textContent = buyEl.textContent.trim() || "COMPRAR AGORA NA SHOPEE";
        if (buyEl.href) zoomBuyBtn.href = buyEl.href;
        zoomBuyBtn.target = buyEl.target || "_blank";
        zoomBuyBtn.rel = buyEl.rel || "noopener noreferrer";
      }

      modal.hidden = false;
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    const fecharZoom = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    document.addEventListener("click", (event) => {
      if (event.target.closest(".buy-now-btn") && !event.target.closest("#productZoomModal")) {
        return;
      }
      const card = event.target.closest(".product-card");
      if (!card) return;
      if (
        event.target.closest(".product-thumb-wrap") ||
        event.target.closest(".product-content") ||
        event.target === card
      ) {
        event.preventDefault();
        abrirZoomDoCard(card);
      }
    });

    if (closeBtn) closeBtn.addEventListener("click", fecharZoom);
    if (backdrop) backdrop.addEventListener("click", fecharZoom);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) fecharZoom();
    });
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
      const isAll = btn.getAttribute("data-category") === "Todos os produtos";
      btn.classList.toggle("is-active", isAll);
      btn.setAttribute("aria-selected", String(isAll));
    });
    renderCatalog(false);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", resetAllFilters);
  }

  categoryPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      categoryPills.forEach((btn) => {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-selected", "false");
      });
      pill.classList.add("is-active");
      pill.setAttribute("aria-selected", "true");
      activeCategory = pill.getAttribute("data-category") || "Todos os produtos";
      currentPage = 1;
      renderCatalog(false);
    });
  });

  // ---------------------------------------------------------------------------
  // RENDERIZAÇÃO DOS CARDS, CARROSSEL EM LOOP INFINITO E PAGINAÇÃO SEQUENCIAL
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
      cancelAnimationFrame(imperdiveisTimer);
      imperdiveisTimer = null;
    }

    const originais = Array.from(track.querySelectorAll(".product-card"));
    if (!originais.length) return;

    if (!track.dataset.loopClonado) {
      originais.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
      track.dataset.loopClonado = "true";
    }

    track.style.transition = "none";

    let posX = 0;
    let pausado = false;
    const velocidade = 0.65;

    const getGap = () => (window.innerWidth <= 900 ? 12 : 20);

    const getPasso = () => {
      const primeiro = track.querySelector(".product-card");
      if (!primeiro) return 0;
      return primeiro.getBoundingClientRect().width + getGap();
    };

    const getLarguraOriginais = () => getPasso() * originais.length;

    const aplicarPosicao = () => {
      const larguraLoop = getLarguraOriginais();
      if (larguraLoop > 0) {
        if (posX >= larguraLoop) posX -= larguraLoop;
        if (posX < 0) posX += larguraLoop;
      }
      track.style.transform = `translate3d(${-posX}px, 0, 0)`;
    };

    const animar = () => {
      if (!pausado) {
        posX += velocidade;
        aplicarPosicao();
      }
      imperdiveisTimer = requestAnimationFrame(animar);
    };

    carouselStepFn = (delta) => {
      posX += delta * getPasso();
      aplicarPosicao();
    };

    imperdiveisTimer = requestAnimationFrame(animar);

    if (!container.dataset.carouselBound) {
      container.dataset.carouselBound = "true";
      container.addEventListener("mouseenter", () => {
        pausado = true;
      });
      container.addEventListener("mouseleave", () => {
        pausado = false;
      });
      container.addEventListener(
        "touchstart",
        () => {
          pausado = true;
        },
        { passive: true }
      );
      container.addEventListener(
        "touchend",
        () => {
          pausado = false;
        },
        { passive: true }
      );
      window.addEventListener("resize", aplicarPosicao);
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

    const isFirst = currentPage <= 1;
    const isLast = currentPage >= totalPages;

    nav.innerHTML = `
      <span class="page-info">Parte ${currentPage} de ${totalPages}</span>
      <div class="page-buttons">
        <button
          type="button"
          class="page-step-btn"
          id="prevPageStepBtn"
          ${isFirst ? "disabled" : ""}
          aria-label="Voltar para a parte anterior"
        >
          ‹ Anterior
        </button>
        <button
          type="button"
          class="page-step-btn is-primary"
          id="nextPageStepBtn"
          ${isLast ? "disabled" : ""}
          aria-label="Ir para a próxima parte"
        >
          Próxima parte ›
        </button>
      </div>
    `;

    const prevBtn = document.getElementById("prevPageStepBtn");
    const nextBtn = document.getElementById("nextPageStepBtn");

    if (prevBtn && !isFirst) {
      prevBtn.addEventListener("click", () => {
        currentPage -= 1;
        renderCatalog(true);
      });
    }

    if (nextBtn && !isLast) {
      nextBtn.addEventListener("click", () => {
        currentPage += 1;
        renderCatalog(true);
      });
    }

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
