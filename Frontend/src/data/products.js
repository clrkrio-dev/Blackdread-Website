// The catalog. Edit this file to change what the shop sells.
//
//   type   tee | hood | shorts | cap   (decides which garment drawing is used)
//   color  garment colour in the drawing
//   ink    colour of the logo print on the drawing
//   print  where the logo sits: chest | big | small | hood | short | cap  (see prints.js)
//   one    true for one-size items (no size picker)
//   flag   optional small label on the product image
//   image  optional photo URL or import. When set, it replaces the drawing,
//          for example:  image: '/products/dread-hoodie-black.jpg'  (file in /public/products)

export const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
export const CATEGORIES = ['All', 'Tees', 'Hoodies', 'Bottoms', 'Headwear'];

export const PRODUCTS = [
  { id: 'tee-logo-blk', name: 'Logo Tee', cat: 'Tees', price: 1290, type: 'tee', color: '#0f0f0f', cname: 'Black', ink: '#dcdcdc', print: 'chest', note: 'Chest print', flag: 'New' },
  { id: 'tee-big-bone', name: 'Billboard Tee', cat: 'Tees', price: 1390, type: 'tee', color: '#d7d7d4', cname: 'Bone', ink: '#0d0d0d', print: 'big', note: 'Oversized print' },
  { id: 'tee-tag-ash', name: 'Tag Tee', cat: 'Tees', price: 1190, type: 'tee', color: '#7b7b7b', cname: 'Ash', ink: '#0d0d0d', print: 'small', note: 'Left chest print' },
  { id: 'hood-blk', name: 'Dread Hoodie', cat: 'Hoodies', price: 2690, type: 'hood', color: '#101010', cname: 'Black', ink: '#dcdcdc', print: 'hood', note: 'Heavyweight fleece', flag: 'Limited' },
  { id: 'hood-chr', name: 'Dread Hoodie', cat: 'Hoodies', price: 2690, type: 'hood', color: '#383838', cname: 'Charcoal', ink: '#dcdcdc', print: 'hood', note: 'Heavyweight fleece' },
  { id: 'short-blk', name: 'Cargo Shorts', cat: 'Bottoms', price: 1890, type: 'shorts', color: '#111111', cname: 'Black', ink: '#dcdcdc', print: 'short', note: 'Cargo pockets' },
  { id: 'short-ash', name: 'Cargo Shorts', cat: 'Bottoms', price: 1890, type: 'shorts', color: '#707070', cname: 'Ash', ink: '#0d0d0d', print: 'short', note: 'Cargo pockets' },
  { id: 'cap-blk', name: 'Dread Cap', cat: 'Headwear', price: 790, type: 'cap', color: '#111111', cname: 'Black', ink: '#dcdcdc', print: 'cap', note: 'Logo cap', one: true },
  { id: 'cap-bone', name: 'Dread Cap', cat: 'Headwear', price: 790, type: 'cap', color: '#d7d7d4', cname: 'Bone', ink: '#0d0d0d', print: 'cap', note: 'Logo cap', one: true },
];

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));

export function getProduct(id) {
  return byId.get(id) ?? null;
}
