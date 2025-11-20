// WorldTaste - Mock Database

import { Country, Recipe } from './types';

export const countries: Country[] = [
  { id: '1', name: 'Itália', flag: '🇮🇹', isPremium: false },
  { id: '2', name: 'Brasil', flag: '🇧🇷', isPremium: false },
  { id: '3', name: 'Japão', flag: '🇯🇵', isPremium: false },
  { id: '4', name: 'México', flag: '🇲🇽', isPremium: false },
  { id: '5', name: 'França', flag: '🇫🇷', isPremium: false },
  { id: '6', name: 'Índia', flag: '🇮🇳', isPremium: true },
  { id: '7', name: 'Tailândia', flag: '🇹🇭', isPremium: true },
  { id: '8', name: 'Espanha', flag: '🇪🇸', isPremium: true },
  { id: '9', name: 'China', flag: '🇨🇳', isPremium: true },
  { id: '10', name: 'Grécia', flag: '🇬🇷', isPremium: true },
];

export const recipes: Recipe[] = [
  // Itália
  {
    id: 'r1',
    countryId: '1',
    name: 'Spaghetti Carbonara',
    imageUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&h=600&fit=crop',
    ingredients: ['400g de spaghetti', '200g de bacon', '4 ovos', '100g de queijo parmesão', 'Sal', 'Pimenta preta'],
    steps: [
      'Cozinhe o spaghetti em água fervente com sal',
      'Frite o bacon até ficar crocante',
      'Bata os ovos com o queijo ralado',
      'Misture o macarrão quente com o bacon',
      'Adicione a mistura de ovos e mexa rapidamente',
      'Tempere com pimenta preta e sirva'
    ],
    prepTime: 30,
    difficulty: 'Médio',
    isPremium: false,
  },
  {
    id: 'r2',
    countryId: '1',
    name: 'Pizza Margherita',
    imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&h=600&fit=crop',
    ingredients: ['Massa de pizza', '400g de molho de tomate', '300g de mussarela', 'Manjericão fresco', 'Azeite', 'Sal'],
    steps: [
      'Abra a massa de pizza',
      'Espalhe o molho de tomate',
      'Adicione a mussarela fatiada',
      'Asse a 220°C por 15 minutos',
      'Finalize com manjericão fresco e azeite'
    ],
    prepTime: 25,
    difficulty: 'Fácil',
    isPremium: false,
  },
  // Brasil
  {
    id: 'r3',
    countryId: '2',
    name: 'Feijoada',
    imageUrl: 'https://images.unsplash.com/photo-1628191081084-c8b0f0b6a681?w=800&h=600&fit=crop',
    ingredients: ['500g de feijão preto', '300g de carne seca', '200g de linguiça', '200g de bacon', 'Alho', 'Cebola', 'Louro'],
    steps: [
      'Deixe o feijão de molho por 8 horas',
      'Cozinhe as carnes separadamente',
      'Refogue alho e cebola',
      'Adicione o feijão e as carnes',
      'Cozinhe por 2 horas em fogo baixo',
      'Sirva com arroz, couve e laranja'
    ],
    prepTime: 180,
    difficulty: 'Difícil',
    isPremium: false,
  },
  {
    id: 'r4',
    countryId: '2',
    name: 'Brigadeiro',
    imageUrl: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=800&h=600&fit=crop',
    ingredients: ['1 lata de leite condensado', '2 colheres de chocolate em pó', '1 colher de manteiga', 'Chocolate granulado'],
    steps: [
      'Misture leite condensado, chocolate e manteiga',
      'Cozinhe em fogo baixo mexendo sempre',
      'Cozinhe até desgrudar da panela',
      'Deixe esfriar',
      'Faça bolinhas e passe no granulado'
    ],
    prepTime: 20,
    difficulty: 'Fácil',
    isPremium: false,
  },
  // Japão
  {
    id: 'r5',
    countryId: '3',
    name: 'Ramen',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop',
    ingredients: ['Macarrão ramen', 'Caldo de frango', 'Ovo cozido', 'Cebolinha', 'Alga nori', 'Shoyu', 'Gengibre'],
    steps: [
      'Prepare o caldo de frango com gengibre',
      'Cozinhe o macarrão ramen',
      'Cozinhe os ovos por 6 minutos',
      'Monte a tigela com caldo e macarrão',
      'Adicione ovo, cebolinha e alga',
      'Tempere com shoyu'
    ],
    prepTime: 45,
    difficulty: 'Médio',
    isPremium: false,
  },
  // México
  {
    id: 'r6',
    countryId: '4',
    name: 'Tacos',
    imageUrl: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&h=600&fit=crop',
    ingredients: ['Tortillas', '500g de carne moída', 'Alface', 'Tomate', 'Queijo', 'Creme azedo', 'Pimenta'],
    steps: [
      'Tempere e frite a carne moída',
      'Aqueça as tortillas',
      'Pique alface e tomate',
      'Monte os tacos com carne',
      'Adicione alface, tomate e queijo',
      'Finalize com creme azedo'
    ],
    prepTime: 25,
    difficulty: 'Fácil',
    isPremium: false,
  },
  // França
  {
    id: 'r7',
    countryId: '5',
    name: 'Croissant',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=600&fit=crop',
    ingredients: ['500g de farinha', '250g de manteiga', '10g de fermento', '50g de açúcar', '250ml de leite', 'Sal'],
    steps: [
      'Prepare a massa com farinha, fermento e leite',
      'Deixe descansar por 1 hora',
      'Lamine a massa com manteiga',
      'Faça dobras triplas 3 vezes',
      'Corte em triângulos e enrole',
      'Asse a 200°C por 20 minutos'
    ],
    prepTime: 240,
    difficulty: 'Difícil',
    isPremium: false,
  },
  // Índia (Premium)
  {
    id: 'r8',
    countryId: '6',
    name: 'Chicken Tikka Masala',
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop',
    ingredients: ['600g de frango', 'Iogurte', 'Curry', 'Tomate', 'Creme de leite', 'Alho', 'Gengibre', 'Especiarias'],
    steps: [
      'Marine o frango com iogurte e especiarias',
      'Grelhe o frango marinado',
      'Prepare o molho com tomate e curry',
      'Adicione o frango ao molho',
      'Finalize com creme de leite',
      'Sirva com arroz basmati'
    ],
    prepTime: 60,
    difficulty: 'Médio',
    isPremium: true,
  },
];

export const foodTypes = [
  'Massas',
  'Carnes',
  'Peixes',
  'Vegetariano',
  'Vegano',
  'Sobremesas',
  'Sopas',
  'Saladas',
];

export const restrictions = [
  'Sem glúten',
  'Sem lactose',
  'Vegetariano',
  'Vegano',
  'Sem frutos do mar',
  'Sem nozes',
];

export const timeOptions = [
  'Menos de 30 min',
  '30-60 min',
  '1-2 horas',
  'Mais de 2 horas',
];
