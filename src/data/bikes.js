// src/data/bikes.js

// 💥 1. IMPORT YOUR DOWNLOADED IMAGES HERE
// Assumes your images are located in src/assets/
import h2rImage from '../assets/kawasaki-h2r.jpg';
import s1000rrImage from '../assets/bmw-s1000rr.jpg';
import r1mImage from '../assets/yamaha-r1m.jpg';
import hayabusaImage from '../assets/suzuki-hayabusa.jpg';
import firebladeImage from '../assets/honda-fireblade-sp.jpg';
import v4sImage from '../assets/ducati-panigale-v4s.jpg';
import rsv4Image from '../assets/aprilia-rsv4-factory.jpg';
import zx10rImage from '../assets/kawasaki-zx10r.jpg';
import m1000rrImage from '../assets/bmw-m1000rr.jpg';
import v2Image from '../assets/ducati-panigale-v2.jpg';


export const superbikeData = [
  {
    id: 'kawasaki-h2r',
    name: 'Ninja H2R',
    manufacturer: 'Kawasaki',
    engine: '998cc Supercharged Inline-4',
    hp: 310,
    torque: '165 Nm @ 12,500 rpm',
    price: 57500,
    topSpeed: '400+ km/h (Track Only)',
    description: 'The world’s only mass-produced supercharged hyperbike. Designed purely for track domination with terrifying power and radical aerodynamics.',
    colors: ['Mirror Coated Matte Spark Black'],
    // 💥 2. USE THE IMPORTED VARIABLE HERE
    imageUrl: h2rImage 
  },
  
  {
    id: 'bmw-s1000rr',
    name: 'S 1000 RR',
    manufacturer: 'BMW Motorrad',
    engine: '999cc Inline-4 (ShiftCam)',
    hp: 205,
    torque: '113 Nm @ 11,000 rpm',
    price: 18995,
    topSpeed: '303 km/h',
    description: 'The benchmark in superbike technology, featuring ShiftCam for optimized power and aggressive, asymmetrical styling. An excellent balance of road and track performance.',
    colors: ['Light White/M Motorsport', 'Black Storm Metallic'],
    imageUrl: s1000rrImage
  },

  {
    id: 'yamaha-r1m',
    name: 'YZF-R1M',
    manufacturer: 'Yamaha',
    engine: '998cc Crossplane Inline-4',
    hp: 200,
    torque: '112 Nm @ 11,500 rpm',
    price: 26999,
    topSpeed: '299 km/h (limited)',
    description: 'A direct descendant of MotoGP technology. The R1M features Electronic Racing Suspension (ERS) and a distinctive crossplane engine note that delivers phenomenal traction.',
    colors: ['Carbon Fiber/Liquid Metal'],
    imageUrl: r1mImage
  },

  {
    id: 'suzuki-hayabusa',
    name: 'Hayabusa',
    manufacturer: 'Suzuki',
    engine: '1340cc Inline-4',
    hp: 190,
    torque: '150 Nm @ 7,000 rpm',
    price: 18799,
    topSpeed: '299 km/h (limited)',
    description: 'The iconic ultimate sport bike, blending raw, low-end power with aerodynamic elegance for supreme stability at impossibly high speeds. A legend reborn.',
    colors: ['Glass Sparkle Black/Candy Burnt Gold', 'Metallic Mat Sword Silver'],
    imageUrl: hayabusaImage
  },

  {
    id: 'honda-fireblade-sp',
    name: 'CBR1000RR-R Fireblade SP',
    manufacturer: 'Honda',
    engine: '999cc Inline-4',
    hp: 215,
    torque: '113 Nm @ 12,500 rpm',
    price: 28500,
    topSpeed: '300+ km/h',
    description: 'Focused on blistering track performance, this Fireblade is equipped with Öhlins Smart Electronic Control (SE-C) suspension and HRC technology.',
    colors: ['Grand Prix Red', 'Mat Pearl Morion Black'],
    imageUrl: firebladeImage
  },

  {
    id: 'ducati-panigale-v4s',
    name: 'Panigale V4 S',
    manufacturer: 'Ducati',
    engine: '1103cc Desmosedici Stradale V4',
    hp: 210,
    torque: '124 Nm @ 9,500 rpm',
    price: 32995,
    topSpeed: '305 km/h',
    description: 'The Italian masterpiece with racing DNA. Features semi-active Öhlins suspension and the aggressive sound of the V4 engine.',
    colors: ['Ducati Red', 'Azzurro Matt'],
    imageUrl: v4sImage
  },

  {
    id: 'aprilia-rsv4-factory',
    name: 'RSV4 1100 Factory',
    manufacturer: 'Aprilia',
    engine: '1099cc V4',
    hp: 217,
    torque: '125 Nm @ 10,500 rpm',
    price: 25999,
    topSpeed: '305 km/h',
    description: 'One of the most powerful and technologically advanced superbikes available. Known for its incredible chassis balance and glorious V4 engine note.',
    colors: ['Speed White', 'Time Attack'],
    imageUrl: rsv4Image
  },

  {
    id: 'kawasaki-zx10r',
    name: 'Ninja ZX-10R',
    manufacturer: 'Kawasaki',
    engine: '998cc Inline-4',
    hp: 203,
    torque: '115 Nm @ 11,400 rpm',
    price: 17799,
    topSpeed: '299 km/h (limited)',
    description: 'The foundation of Kawasaki’s WorldSBK dominance. A proven, powerful, and reliable track weapon with advanced electronics.',
    colors: ['Lime Green/Ebony', 'Pearl Robotic White'],
    imageUrl: zx10rImage
  },

  {
    id: 'bmw-m1000rr',
    name: 'M 1000 RR',
    manufacturer: 'BMW Motorrad',
    engine: '999cc Inline-4',
    hp: 212,
    torque: '113 Nm @ 11,000 rpm',
    price: 33345,
    topSpeed: '314 km/h',
    description: 'The first-ever M-series superbike. Features carbon fiber components, aggressive winglets, and extreme performance components for the most demanding riders.',
    colors: ['Light White/M Motorsport (Carbon)'],
    imageUrl: m1000rrImage
  },

  {
    id: 'ducati-panigale-v2',
    name: 'Panigale V2',
    manufacturer: 'Ducati',
    engine: '955cc Superquadro V-twin',
    hp: 155,
    torque: '104 Nm @ 9,000 rpm',
    price: 18595,
    topSpeed: '280 km/h',
    description: 'The ideal blend of power and precision. The Superquadro V2 delivers Ducati’s signature character in a more street-friendly, manageable package.',
    colors: ['Ducati Red', 'Black On Black'],
    imageUrl: v2Image
  },
];