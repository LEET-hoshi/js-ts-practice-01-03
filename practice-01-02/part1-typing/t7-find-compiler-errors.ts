interface Product {
  id: number;
  title: string;
  price: number;
  tags: string[];
}

const products: Product[] = [
  { id: 1, title: "Кофе", price: 450, tags: ["напитки"] },
  { id: 2, title: "Кружка", price: 900, tags: [] },
];

function findProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

const coffee = findProduct(1);
console.log(coffee?.title);

const total: number = products.reduce((sum, p) => sum + p.price, 0);

products[0].tags.push("кофе");

const titles = products.map((p) => p.title);

export { findProduct };
