import type { NicheId, Section, SectionId, SiteConfig } from './types';

const s = (p: Partial<Section> & { items?: Section['items'] }): Section => ({
  enabled: true,
  eyebrow: '',
  title: '',
  subtitle: '',
  items: [],
  ...p,
});

const baseContact = {
  whatsapp: '(11) 99999-9999',
  whatsappMessage: 'Olá! Vi o site e gostaria de mais informações.',
  phone: '(11) 3333-3333',
  email: 'contato@seunegocio.com.br',
  instagram: '@seunegocio',
  address: 'Av. Paulista, 1000 - São Paulo, SP',
  hours: 'Seg a Sex 9h–19h · Sáb 9h–14h',
  showMap: true,
};

export const NICHES: { id: NicheId; label: string; emoji: string }[] = [
  { id: 'barbearia', label: 'Barbearia', emoji: '💈' },
  { id: 'hospedagem', label: 'Hospedagem / Airbnb', emoji: '🏡' },
  { id: 'marmoraria', label: 'Marmoraria', emoji: '🪨' },
  { id: 'restaurante', label: 'Restaurante', emoji: '🍽️' },
  { id: 'academia', label: 'Academia', emoji: '🏋️' },
];

type Builder = () => SiteConfig;

const barbearia: Builder = () => ({
  niche: 'barbearia',
  brand: {
    name: 'Navalha Club',
    logo: '',
    eyebrow: 'Barbearia premium no coração da cidade',
    headline: 'Seu estilo, afiado no detalhe',
    highlight: 'afiado no detalhe',
    subheadline:
      'Cortes clássicos e modernos, barba na toalha quente e um ambiente feito pra você relaxar. Agende em segundos pelo WhatsApp.',
    ctaPrimary: 'Agendar horário',
    ctaSecondary: 'Ver serviços',
    heroImage: '',
    marquee: 'Corte degradê, Barba completa, Pigmentação, Sobrancelha, Cerveja gelada, Ambiente climatizado, Wi-Fi grátis',
    metaDescription: 'Barbearia premium: cortes, barba e tratamentos masculinos. Agende pelo WhatsApp.',
  },
  contact: { ...baseContact, hours: 'Ter a Sáb 9h–20h' },
  theme: { primary: '#f5a524', secondary: '#e5484d', background: '#000000', font: 'moderna', radius: 18, glow: true },
  sections: {
    stats: s({
      items: [
        { value: '12', label: 'anos de experiência' },
        { value: '8.500+', label: 'clientes atendidos' },
        { value: '4.9', label: 'nota no Google' },
        { value: '6', label: 'barbeiros especialistas' },
      ],
    }),
    about: s({
      eyebrow: 'Sobre nós',
      title: 'Mais que um corte: um ritual',
      subtitle:
        'Nascemos da paixão pela barbearia tradicional. Aqui cada cliente é recebido com atenção, café ou cerveja, e sai com o visual que combina com quem ele é.',
      items: [{ text: 'Profissionais certificados' }, { text: 'Produtos premium' }, { text: 'Ambiente climatizado' }],
    }),
    services: s({
      eyebrow: 'Serviços',
      title: 'Tudo que seu visual precisa',
      subtitle: 'Escolha o serviço e agende direto com o barbeiro.',
      items: [
        { icon: 'scissors', title: 'Corte masculino', text: 'Tesoura ou máquina, do clássico ao degradê.', price: 'R$ 45' },
        { icon: 'razor', title: 'Barba completa', text: 'Toalha quente, navalha e hidratação.', price: 'R$ 35' },
        { icon: 'crown', title: 'Corte + Barba', text: 'O combo completo com desconto.', price: 'R$ 70' },
        { icon: 'sparkles', title: 'Pigmentação', text: 'Preenchimento de falhas na barba ou cabelo.', price: 'R$ 40' },
        { icon: 'droplet', title: 'Hidratação capilar', text: 'Tratamento para fios mais fortes.', price: 'R$ 30' },
        { icon: 'star', title: 'Sobrancelha', text: 'Acabamento na navalha ou pinça.', price: 'R$ 15' },
      ],
    }),
    features: s({
      eyebrow: 'Diferenciais',
      title: 'Por que escolher a gente',
      subtitle: '',
      items: [
        { icon: 'crown', title: 'Experiência premium', text: 'Do café à finalização, cada detalhe pensado pra você sair renovado.' },
        { icon: 'calendar', title: 'Agendamento fácil', text: 'Marque pelo WhatsApp em segundos.' },
        { icon: 'clock', title: 'Pontualidade', text: 'Seu horário é respeitado.' },
        { icon: 'award', title: 'Barbeiros premiados', text: 'Equipe em constante atualização.' },
        { icon: 'coffee', title: 'Café e cerveja', text: 'Cortesia enquanto você espera.' },
      ],
    }),
    gallery: s({
      eyebrow: 'Portfólio',
      title: 'Trabalhos recentes',
      subtitle: 'Alguns cortes que saíram da nossa cadeira.',
      items: [{ title: 'Degradê navalhado' }, { title: 'Barba lenhador' }, { title: 'Social clássico' }, { title: 'Crop texturizado' }, { title: 'Pigmentação' }, { title: 'Nosso espaço' }],
    }),
    steps: s({
      eyebrow: 'Como funciona',
      title: 'Agende em 3 passos',
      items: [
        { icon: 'whatsapp', title: 'Chame no WhatsApp', text: 'Diga o serviço e o melhor horário.' },
        { icon: 'calendar', title: 'Confirme o horário', text: 'Reservamos a cadeira pra você.' },
        { icon: 'scissors', title: 'Chegue e relaxe', text: 'O resto é com a gente.' },
      ],
    }),
    testimonials: s({
      eyebrow: 'Depoimentos',
      title: 'Quem senta na cadeira, volta',
      items: [
        { name: 'Rafael M.', role: 'Cliente há 3 anos', text: 'Melhor degradê da cidade. Atendimento impecável e ambiente top.' },
        { name: 'Lucas A.', role: 'Cliente', text: 'Barba na toalha quente é outro nível. Virei cliente fiel.' },
        { name: 'Diego S.', role: 'Cliente', text: 'Pontuais, caprichosos e com uma cerveja gelada. Recomendo demais.' },
      ],
    }),
    pricing: s({
      eyebrow: 'Clube de assinatura',
      title: 'Visual em dia, todo mês',
      subtitle: 'Assine e economize com cortes ilimitados.',
      items: [
        { name: 'Corte', price: 'R$ 99', period: '/mês', features: 'Cortes ilimitados\nAgendamento prioritário\n10% em produtos' },
        { name: 'Corte + Barba', price: 'R$ 159', period: '/mês', features: 'Cortes e barbas ilimitados\nAgendamento prioritário\n15% em produtos\nBebida cortesia', highlight: true, badge: 'Mais escolhido' },
        { name: 'Black', price: 'R$ 219', period: '/mês', features: 'Tudo do plano anterior\nPigmentação e hidratação\nSobrancelha inclusa' },
      ],
    }),
    faq: s({
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      items: [
        { q: 'Preciso agendar?', a: 'Recomendamos agendar pelo WhatsApp, mas atendemos por ordem de chegada quando há horário livre.' },
        { q: 'Quais formas de pagamento?', a: 'Pix, cartões de crédito e débito e dinheiro.' },
        { q: 'Tem estacionamento?', a: 'Sim, temos convênio com o estacionamento ao lado.' },
      ],
    }),
    cta: s({ title: 'Bora renovar o visual?', subtitle: 'Garanta seu horário hoje mesmo.', button: 'Agendar agora' }),
    contact: s({ eyebrow: 'Contato', title: 'Venha nos visitar' }),
  },
});

const hospedagem: Builder = () => ({
  niche: 'hospedagem',
  brand: {
    name: 'Casa Brisa',
    logo: '',
    eyebrow: 'Hospedagem à beira-mar',
    headline: 'Dias leves, noites inesquecíveis',
    highlight: 'noites inesquecíveis',
    subheadline:
      'Acomodações charmosas a poucos passos da praia, com café da manhã, piscina e todo o conforto de casa. Reserve direto e pague menos.',
    ctaPrimary: 'Reservar pelo WhatsApp',
    ctaSecondary: 'Ver acomodações',
    heroImage: '',
    marquee: 'Pé na areia, Café da manhã incluso, Piscina, Wi-Fi rápido, Pet friendly, Estacionamento, Check-in flexível',
    metaDescription: 'Hospedagem à beira-mar com café da manhã e piscina. Reserve direto pelo WhatsApp.',
  },
  contact: { ...baseContact, address: 'Rua da Praia, 120 - Ubatuba, SP', hours: 'Check-in 14h · Check-out 11h' },
  theme: { primary: '#38bdf8', secondary: '#a78bfa', background: '#03060b', font: 'elegante', radius: 22, glow: true },
  sections: {
    stats: s({
      items: [
        { value: '4.97', label: 'avaliação dos hóspedes' },
        { value: '50m', label: 'da praia' },
        { value: '1.200+', label: 'estadias' },
        { value: 'Superhost', label: 'há 5 anos' },
      ],
    }),
    about: s({
      eyebrow: 'O lugar',
      title: 'Seu refúgio perto do mar',
      subtitle:
        'Uma casa pensada para descansar: ambientes iluminados, roupa de cama de qualidade, área verde e o som do mar ao fundo. Ideal para casais, famílias e quem trabalha remoto.',
      items: [{ text: 'Reserva direta sem taxas' }, { text: 'Limpeza profissional' }, { text: 'Atendimento 24h' }],
    }),
    services: s({
      eyebrow: 'Acomodações',
      title: 'Escolha seu cantinho',
      subtitle: 'Valores por noite, com café da manhã incluso.',
      items: [
        { icon: 'bed', title: 'Suíte Mar', text: 'Cama queen, varanda com vista e ar-condicionado. Até 2 pessoas.', price: 'R$ 390' },
        { icon: 'home', title: 'Chalé Jardim', text: 'Chalé privativo com cozinha compacta. Até 4 pessoas.', price: 'R$ 520' },
        { icon: 'crown', title: 'Casa Inteira', text: '3 quartos, piscina privativa e churrasqueira. Até 8 pessoas.', price: 'R$ 1.290' },
      ],
    }),
    features: s({
      eyebrow: 'Comodidades',
      title: 'Tudo pensado para você',
      items: [
        { icon: 'pool', title: 'Piscina e deck', text: 'Área de lazer com espreguiçadeiras para curtir o pôr do sol.' },
        { icon: 'coffee', title: 'Café da manhã', text: 'Caseiro e farto, servido todos os dias.' },
        { icon: 'wifi', title: 'Wi-Fi 500 Mb', text: 'Perfeito para home office.' },
        { icon: 'car', title: 'Estacionamento', text: 'Vagas cobertas e gratuitas.' },
        { icon: 'heart', title: 'Pet friendly', text: 'Seu pet também é bem-vindo.' },
      ],
    }),
    gallery: s({
      eyebrow: 'Galeria',
      title: 'Conheça cada detalhe',
      items: [{ title: 'Fachada' }, { title: 'Suíte Mar' }, { title: 'Piscina' }, { title: 'Café da manhã' }, { title: 'Varanda' }, { title: 'Praia' }],
    }),
    steps: s({
      eyebrow: 'Reserva',
      title: 'Reservar é simples',
      items: [
        { icon: 'calendar', title: 'Escolha as datas', text: 'Envie as datas e número de hóspedes.' },
        { icon: 'whatsapp', title: 'Receba o orçamento', text: 'Respondemos rapidinho com disponibilidade.' },
        { icon: 'key', title: 'Garanta sua estadia', text: 'Sinal via Pix e pronto, é só fazer as malas.' },
      ],
    }),
    testimonials: s({
      eyebrow: 'Hóspedes',
      title: 'O que dizem sobre nós',
      items: [
        { name: 'Mariana e Paulo', role: 'Hospedaram em março', text: 'Lugar lindo, limpíssimo e o café da manhã é um espetáculo. Voltaremos!' },
        { name: 'Ana C.', role: 'Viagem em família', text: 'As crianças amaram a piscina. Anfitriões super atenciosos.' },
        { name: 'Thiago R.', role: 'Trabalho remoto', text: 'Internet ótima e silêncio total. Melhor home office da minha vida.' },
      ],
    }),
    pricing: s({ enabled: false, eyebrow: 'Pacotes', title: 'Pacotes especiais', items: [] }),
    faq: s({
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      items: [
        { q: 'Qual o horário de check-in e check-out?', a: 'Check-in a partir das 14h e check-out até 11h. Consulte flexibilidade.' },
        { q: 'Aceitam pets?', a: 'Sim! Pets de pequeno e médio porte são bem-vindos.' },
        { q: 'Como funciona o pagamento?', a: '50% de sinal via Pix para confirmar e o restante no check-in.' },
        { q: 'Qual a política de cancelamento?', a: 'Cancelamento gratuito até 7 dias antes da chegada.' },
      ],
    }),
    cta: s({ title: 'Sua próxima viagem começa aqui', subtitle: 'Consulte disponibilidade e garanta o melhor preço reservando direto.', button: 'Consultar datas' }),
    contact: s({ eyebrow: 'Localização', title: 'Como chegar' }),
  },
});

const marmoraria: Builder = () => ({
  niche: 'marmoraria',
  brand: {
    name: 'Pedra Nobre',
    logo: '',
    eyebrow: 'Marmoraria · Mármores, granitos e quartzos',
    headline: 'A pedra certa transforma o ambiente',
    highlight: 'transforma o ambiente',
    subheadline:
      'Bancadas, pias, escadas, pisos e revestimentos sob medida. Medição gratuita, acabamento impecável e instalação com garantia.',
    ctaPrimary: 'Pedir orçamento',
    ctaSecondary: 'Ver materiais',
    heroImage: '',
    marquee: 'Mármore, Granito, Quartzo, Quartzito, Porcelanato, Bancadas, Ilhas gourmet, Escadas, Lavatórios',
    metaDescription: 'Marmoraria com bancadas, pias e revestimentos sob medida. Medição gratuita e instalação com garantia.',
  },
  contact: { ...baseContact, hours: 'Seg a Sex 8h–18h · Sáb 8h–12h' },
  theme: { primary: '#d4b483', secondary: '#9aa5b1', background: '#060606', font: 'classica', radius: 10, glow: true },
  sections: {
    stats: s({
      items: [
        { value: '20+', label: 'anos no mercado' },
        { value: '3.000+', label: 'projetos entregues' },
        { value: '60+', label: 'tipos de pedra' },
        { value: '5 anos', label: 'de garantia' },
      ],
    }),
    about: s({
      eyebrow: 'Quem somos',
      title: 'Tradição em cada corte',
      subtitle:
        'Trabalhamos com as melhores pedras nacionais e importadas, maquinário de precisão e uma equipe que entende de acabamento. Do projeto à instalação, cuidamos de tudo.',
      items: [{ text: 'Medição gratuita' }, { text: 'Corte de precisão' }, { text: 'Instalação própria' }],
    }),
    services: s({
      eyebrow: 'Produtos',
      title: 'Soluções sob medida',
      subtitle: 'Para cozinhas, banheiros, áreas gourmet e fachadas.',
      items: [
        { icon: 'layers', title: 'Bancadas de cozinha', text: 'Granito, quartzo ou mármore com cuba esculpida ou embutida.' },
        { icon: 'droplet', title: 'Banheiros e lavabos', text: 'Lavatórios, nichos e revestimentos.' },
        { icon: 'flame', title: 'Áreas gourmet', text: 'Ilhas, churrasqueiras e balcões.' },
        { icon: 'ruler', title: 'Escadas e soleiras', text: 'Degraus, peitoris e acabamentos.' },
        { icon: 'home', title: 'Pisos e paredes', text: 'Revestimentos nobres para qualquer ambiente.' },
        { icon: 'gem', title: 'Peças especiais', text: 'Mesas, aparadores e projetos exclusivos.' },
      ],
    }),
    features: s({
      eyebrow: 'Diferenciais',
      title: 'Qualidade do começo ao fim',
      items: [
        { icon: 'gem', title: 'Showroom com 60+ pedras', text: 'Veja e toque o material antes de escolher. Ajudamos a combinar com seu projeto.' },
        { icon: 'ruler', title: 'Medição a laser', text: 'Precisão milimétrica.' },
        { icon: 'truck', title: 'Entrega e instalação', text: 'Equipe própria e cuidadosa.' },
        { icon: 'shield', title: 'Garantia de 5 anos', text: 'Tranquilidade no pós-obra.' },
        { icon: 'clock', title: 'Prazo cumprido', text: 'Cronograma claro do início ao fim.' },
      ],
    }),
    gallery: s({
      eyebrow: 'Projetos',
      title: 'Obras entregues',
      items: [{ title: 'Ilha em quartzo branco' }, { title: 'Lavabo em mármore' }, { title: 'Escada em granito' }, { title: 'Área gourmet' }, { title: 'Bancada preta' }, { title: 'Showroom' }],
    }),
    steps: s({
      eyebrow: 'Processo',
      title: 'Do orçamento à instalação',
      items: [
        { icon: 'whatsapp', title: 'Orçamento', text: 'Envie fotos ou o projeto pelo WhatsApp.' },
        { icon: 'ruler', title: 'Medição', text: 'Visitamos a obra sem custo.' },
        { icon: 'hammer', title: 'Produção', text: 'Corte e acabamento em nossa fábrica.' },
        { icon: 'truck', title: 'Instalação', text: 'Entrega e montagem com garantia.' },
      ],
    }),
    testimonials: s({
      eyebrow: 'Clientes',
      title: 'Quem fez, recomenda',
      items: [
        { name: 'Arq. Juliana P.', role: 'Arquiteta', text: 'Parceiros em todos os meus projetos. Acabamento perfeito e prazo cumprido.' },
        { name: 'Roberto L.', role: 'Cliente residencial', text: 'Minha cozinha ficou linda. Atendimento muito profissional.' },
        { name: 'Construtora Alfa', role: 'Parceira', text: 'Fornecedor de confiança para nossas obras há mais de 10 anos.' },
      ],
    }),
    pricing: s({ enabled: false, eyebrow: '', title: 'Tabela', items: [] }),
    faq: s({
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      items: [
        { q: 'A medição é gratuita?', a: 'Sim, na cidade e região. Consulte para outras localidades.' },
        { q: 'Qual o prazo de entrega?', a: 'Em média de 7 a 15 dias úteis após a medição, conforme o projeto.' },
        { q: 'Qual a diferença entre granito e quartzo?', a: 'O granito é natural e muito resistente; o quartzo é industrializado, uniforme e pouco poroso. Ajudamos você a escolher.' },
      ],
    }),
    cta: s({ title: 'Tem um projeto em mente?', subtitle: 'Mande as medidas ou o projeto e receba seu orçamento sem compromisso.', button: 'Solicitar orçamento' }),
    contact: s({ eyebrow: 'Contato', title: 'Visite nosso showroom' }),
  },
});

const restaurante: Builder = () => ({
  niche: 'restaurante',
  brand: {
    name: 'Brasa & Vinho',
    logo: '',
    eyebrow: 'Cozinha de fogo e carta de vinhos',
    headline: 'Sabores que pedem um brinde',
    highlight: 'pedem um brinde',
    subheadline:
      'Cortes na brasa, massas artesanais e uma carta de vinhos escolhida a dedo. Reserve sua mesa ou peça pelo delivery.',
    ctaPrimary: 'Reservar mesa',
    ctaSecondary: 'Ver cardápio',
    heroImage: '',
    marquee: 'Parrilla, Massas artesanais, Carta de vinhos, Sobremesas da casa, Música ao vivo, Delivery, Espaço kids',
    metaDescription: 'Restaurante com cortes na brasa, massas artesanais e carta de vinhos. Reserve pelo WhatsApp.',
  },
  contact: { ...baseContact, hours: 'Ter a Dom 12h–15h · 19h–23h30' },
  theme: { primary: '#ff6b35', secondary: '#c2185b', background: '#070403', font: 'elegante', radius: 16, glow: true },
  sections: {
    stats: s({
      items: [
        { value: '4.8', label: 'no Google' },
        { value: '120+', label: 'rótulos de vinho' },
        { value: '15', label: 'anos de história' },
        { value: '200', label: 'lugares' },
      ],
    }),
    about: s({
      eyebrow: 'Nossa história',
      title: 'Fogo, tempo e bons ingredientes',
      subtitle:
        'Começamos como uma pequena parrilla de família e hoje recebemos quem gosta de comer bem sem pressa. Ingredientes frescos, receitas autorais e serviço caloroso.',
      items: [{ text: 'Ingredientes locais' }, { text: 'Chef premiado' }, { text: 'Ambiente acolhedor' }],
    }),
    services: s({
      eyebrow: 'Cardápio',
      title: 'Destaques da casa',
      subtitle: 'Uma prévia do que te espera.',
      items: [
        { icon: 'flame', title: 'Ancho na brasa', text: '400g, farofa da casa e legumes tostados.', price: 'R$ 129' },
        { icon: 'utensils', title: 'Ravioli de costela', text: 'Massa fresca, demi-glace e parmesão.', price: 'R$ 79' },
        { icon: 'leaf', title: 'Salada da horta', text: 'Folhas, burrata e vinagrete de mel.', price: 'R$ 49' },
        { icon: 'chef', title: 'Polvo grelhado', text: 'Batatas ao murro e azeite de ervas.', price: 'R$ 139' },
        { icon: 'wine', title: 'Taça de vinho', text: 'Seleção do sommelier.', price: 'R$ 32' },
        { icon: 'heart', title: 'Petit gâteau', text: 'Com sorvete de baunilha.', price: 'R$ 36' },
      ],
    }),
    features: s({
      eyebrow: 'Experiência',
      title: 'Muito além do prato',
      items: [
        { icon: 'wine', title: 'Adega climatizada', text: 'Mais de 120 rótulos e sommelier para harmonizar sua noite.' },
        { icon: 'flame', title: 'Parrilla aberta', text: 'Veja seu corte sendo preparado.' },
        { icon: 'users', title: 'Eventos privados', text: 'Espaço para aniversários e empresas.' },
        { icon: 'smile', title: 'Espaço kids', text: 'Diversão para os pequenos.' },
        { icon: 'truck', title: 'Delivery', text: 'O sabor da casa na sua casa.' },
      ],
    }),
    gallery: s({
      eyebrow: 'Galeria',
      title: 'Para abrir o apetite',
      items: [{ title: 'Ancho na brasa' }, { title: 'Salão' }, { title: 'Massas' }, { title: 'Adega' }, { title: 'Sobremesas' }, { title: 'Varanda' }],
    }),
    steps: s({ enabled: false, eyebrow: 'Reservas', title: 'Como reservar', items: [] }),
    testimonials: s({
      eyebrow: 'Avaliações',
      title: 'Quem provou, aprovou',
      items: [
        { name: 'Fernanda L.', role: 'Jantar de aniversário', text: 'Comida maravilhosa e atendimento impecável. Noite perfeita!' },
        { name: 'Marcos T.', role: 'Cliente frequente', text: 'O melhor ancho que já comi. A carta de vinhos é excelente.' },
        { name: 'Patrícia G.', role: 'Almoço em família', text: 'Ambiente lindo e as crianças adoraram o espaço kids.' },
      ],
    }),
    pricing: s({ enabled: false, eyebrow: '', title: 'Menus', items: [] }),
    faq: s({
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      items: [
        { q: 'Precisa reservar?', a: 'Recomendamos reservar, principalmente às sextas e sábados.' },
        { q: 'Tem opções vegetarianas?', a: 'Sim, temos pratos vegetarianos e opções sem glúten.' },
        { q: 'Cobram rolha?', a: 'Sim, taxa de rolha de R$ 50 por garrafa.' },
      ],
    }),
    cta: s({ title: 'Sua mesa está esperando', subtitle: 'Reserve agora e garanta o melhor lugar da casa.', button: 'Fazer reserva' }),
    contact: s({ eyebrow: 'Endereço', title: 'Venha nos visitar' }),
  },
});

const academia: Builder = () => ({
  niche: 'academia',
  brand: {
    name: 'Força Total',
    logo: '',
    eyebrow: 'Academia · Musculação · Funcional · Lutas',
    headline: 'Supere seus limites todos os dias',
    highlight: 'seus limites',
    subheadline:
      'Equipamentos de ponta, professores que acompanham de verdade e planos que cabem no bolso. Faça uma aula experimental grátis.',
    ctaPrimary: 'Aula grátis',
    ctaSecondary: 'Ver planos',
    heroImage: '',
    marquee: 'Musculação, Cross training, Funcional, Muay thai, Spinning, Avaliação física, Aberto 24h',
    metaDescription: 'Academia com musculação, funcional e lutas. Agende uma aula experimental grátis.',
  },
  contact: { ...baseContact, hours: 'Seg a Sex 5h–23h · Sáb e Dom 8h–18h' },
  theme: { primary: '#a3e635', secondary: '#22d3ee', background: '#000000', font: 'moderna', radius: 14, glow: true },
  sections: {
    stats: s({
      items: [
        { value: '2.000+', label: 'alunos ativos' },
        { value: '1.500m²', label: 'de área de treino' },
        { value: '30+', label: 'aulas por semana' },
        { value: '18h', label: 'abertos por dia' },
      ],
    }),
    about: s({
      eyebrow: 'A academia',
      title: 'Estrutura completa para seu objetivo',
      subtitle:
        'Seja para emagrecer, ganhar massa ou ter mais saúde, aqui você encontra estrutura, método e uma comunidade que te puxa pra cima.',
      items: [{ text: 'Avaliação física inclusa' }, { text: 'Treinos personalizados' }, { text: 'App de treino' }],
    }),
    services: s({
      eyebrow: 'Modalidades',
      title: 'Treine do seu jeito',
      subtitle: 'Todas inclusas no plano completo.',
      items: [
        { icon: 'dumbbell', title: 'Musculação', text: 'Equipamentos modernos e acompanhamento.' },
        { icon: 'flame', title: 'Cross training', text: 'Alta intensidade em turmas motivadas.' },
        { icon: 'pulse', title: 'Funcional', text: 'Condicionamento e mobilidade.' },
        { icon: 'trophy', title: 'Muay thai', text: 'Técnica, defesa pessoal e queima calórica.' },
        { icon: 'zap', title: 'Spinning', text: 'Aulas com música e muita energia.' },
        { icon: 'heart', title: 'Pilates', text: 'Postura, força e flexibilidade.' },
      ],
    }),
    features: s({
      eyebrow: 'Diferenciais',
      title: 'Feita para resultados',
      items: [
        { icon: 'users', title: 'Professores de verdade', text: 'Profissionais no salão em todos os horários, corrigindo e motivando você.' },
        { icon: 'snow', title: 'Climatizada', text: 'Conforto o ano inteiro.' },
        { icon: 'car', title: 'Estacionamento', text: 'Gratuito para alunos.' },
        { icon: 'pulse', title: 'Avaliação física', text: 'Acompanhe sua evolução.' },
        { icon: 'clock', title: 'Horário estendido', text: 'Treine antes ou depois do trabalho.' },
      ],
    }),
    gallery: s({
      eyebrow: 'Estrutura',
      title: 'Conheça nosso espaço',
      items: [{ title: 'Musculação' }, { title: 'Sala de cross' }, { title: 'Spinning' }, { title: 'Tatame' }, { title: 'Cardio' }, { title: 'Vestiários' }],
    }),
    steps: s({
      eyebrow: 'Comece hoje',
      title: 'Sua jornada em 3 passos',
      items: [
        { icon: 'calendar', title: 'Agende a aula grátis', text: 'Escolha o melhor horário pra você.' },
        { icon: 'pulse', title: 'Faça a avaliação', text: 'Entendemos seu objetivo.' },
        { icon: 'trophy', title: 'Comece a evoluir', text: 'Treino montado sob medida.' },
      ],
    }),
    testimonials: s({
      eyebrow: 'Resultados',
      title: 'Histórias de quem treina aqui',
      items: [
        { name: 'Carla F.', role: 'Aluna há 1 ano', text: 'Perdi 14kg com acompanhamento dos professores. Mudou minha vida!' },
        { name: 'Bruno H.', role: 'Aluno', text: 'Melhor estrutura da região e ambiente muito motivador.' },
        { name: 'Juliana R.', role: 'Aluna de cross', text: 'As aulas são viciantes. Turma incrível e professores atenciosos.' },
      ],
    }),
    pricing: s({
      eyebrow: 'Planos',
      title: 'Escolha seu plano',
      subtitle: 'Sem taxa de matrícula neste mês.',
      items: [
        { name: 'Básico', price: 'R$ 89', period: '/mês', features: 'Musculação\nAvaliação física\nApp de treino' },
        { name: 'Completo', price: 'R$ 129', period: '/mês', features: 'Musculação + todas as aulas\nAvaliação trimestral\nApp de treino\nLeve um amigo 1x/mês', highlight: true, badge: 'Mais popular' },
        { name: 'Anual', price: 'R$ 99', period: '/mês', features: 'Plano completo\nFidelidade de 12 meses\nCamiseta exclusiva' },
      ],
    }),
    faq: s({
      eyebrow: 'Dúvidas',
      title: 'Perguntas frequentes',
      items: [
        { q: 'A aula experimental é grátis mesmo?', a: 'Sim! Agende pelo WhatsApp e venha treinar sem compromisso.' },
        { q: 'Tem fidelidade?', a: 'Apenas no plano anual. Os demais podem ser cancelados a qualquer momento.' },
        { q: 'Preciso de exame médico?', a: 'Pedimos o preenchimento do questionário de prontidão (PAR-Q) e recomendamos avaliação médica.' },
      ],
    }),
    cta: s({ title: 'Seu primeiro treino é por nossa conta', subtitle: 'Agende uma aula experimental gratuita e sinta a diferença.', button: 'Quero minha aula grátis' }),
    contact: s({ eyebrow: 'Contato', title: 'Venha treinar com a gente' }),
  },
});

const BUILDERS: Record<NicheId, Builder> = { barbearia, hospedagem, marmoraria, restaurante, academia };

export function preset(id: NicheId): SiteConfig {
  return BUILDERS[id]();
}

export const SECTION_ORDER: SectionId[] = [
  'gallery',
  'stats',
  'about',
  'services',
  'features',
  'steps',
  'testimonials',
  'pricing',
  'faq',
  'cta',
  'contact',
];
