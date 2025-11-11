import { Product } from '../types/Product';
import pc from '../assets/note asus strix.jpg';
import catan from '../assets/Catan.jpeg'
import carcassone from '../assets/Carcassonne.jpg'
import xbox from '../assets/Controlador Inalámbrico Xbox Series X.jpg'
import audifonos_h from '../assets/HyperX Cloud II.webp'
import ps5 from '../assets/PlayStation 5.webp'
import silla_titan from '../assets/Silla Gamer Secretlab Titan.jpg'
import mouse_G502 from '../assets/Mouse Gamer Logitech G502 HERO.webp'
import mousepad_goliat_ex from '../assets/Mousepad Razer Goliathus Extended.avif'
import polera_p from '../assets/polera personalizada.png'

export const products: Product[] = [
  {
    id: 1,
    name: 'Catan',
    price: 29990,
    image: catan,
    category: 'Juegos de Mesa',
    description: 'Un clásico juego de estrategia donde los jugadores compiten por colonizar y expandirse en la isla de Catan. Ideal para 3-4 jugadores y perfecto para noches de juego en familia o con amigos.',
    stock: 8
  },
  {
    id: 2,
    name: 'Carcassone',
    price: 24990,
    image: carcassone,
    category: 'Juegos de Mesa',
    description: 'Un juego de colocación de fichas donde los jugadores construyen el paisaje alrededor de la fortaleza medieval de Carcassonne. Ideal para 2-5 jugadores y fácil de aprender.',
    stock: 15
  },
  {
    id: 3,
    name: 'Controlador Inalámbrico Xbox Series X',
    price: 59990,
    image: xbox,
    category: 'Accesorios',
    description: 'Ofrece una experiencia de juego cómoda con botones mapeables y una respuesta táctil mejorada. Compatible con consolas Xbox y PC.',
    stock: 20
  },
  {
    id: 4,
    name: 'Auriculares Gamer HyperX Cloud II',
    price: 79990,
    image: audifonos_h,
    category: 'Accesorios',
    description: 'Proporcionan un sonido envolvente de calidad con un micrófono desmontable y almohadillas de espuma viscoelástica para mayor comodidad durante largas sesiones de juego.',
    stock: 12
  },
  {
    id: 5,
    name: 'PlayStation 5',
    price: 549990,
    image: ps5,
    category: 'Consolas',
    description: 'La consola de última generación de Sony, que ofrece gráficos impresionantes y tiempos de carga ultrarrápidos para una experiencia de juego inmersiva.',
    stock: 3
  },
  {
    id: 6,
    name: 'Notebook Gamer ASUS ROG Strix',
    price: 1299990,
    image: pc,
    category: 'Computadores Gamers',
    description: 'Un potente equipo diseñado para los gamers más exigentes, equipado con los últimos componentes para ofrecer un rendimiento excepcional en cualquier juego.',
    stock: 5
  },
    {
    id: 7,
    name: 'Silla Gamer Secretlab Titan',
    price: 349990,
    image: silla_titan,
    category: 'Sillas Gamers',
    description: 'Diseñada para el máximo confort, esta silla ofrece un soporte ergonómico y personalización ajustable para sesiones de juego prolongadas.',
    stock: 7
  },
  {
  id: 8,
  name: 'Mouse Gamer Logitech G502 HERO',
  price: 49990,
  image: mouse_G502,
  category: 'Mouse',
  description: 'Con sensor de alta precisión y botones personalizables, este mouse es ideal para gamers que buscan un control preciso y personalización.',
  stock: 10
},
    {
    id: 9,
    name: 'Mousepad Razer Goliathus Extended Chroma',
    price: 29990,
    image: mousepad_goliat_ex,
    category: 'Mousepad',
    description: 'Ofrece un área de juego amplia con iluminación RGB personalizable, asegurando una superficie suave y uniforme para el movimiento del mouse.',
    stock: 2
  },
    {
    id: 10,
    name: 'Polera Gamer Personalizada "Level-Up"',
    price: 14990,
    image: polera_p,
    category: 'Polera Personalizada',
    description: 'Una camiseta cómoda y estilizada, con la posibilidad de personalizarla con tu gamer tag o diseño favorito.',
    stock: 20
  },
];
