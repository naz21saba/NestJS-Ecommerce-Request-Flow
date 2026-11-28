import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Minimal Watch', price: 59, category: 'Accessories', description: 'Clean everyday watch with a modern minimal design.' },
    { id: 2, name: 'Urban Sneakers', price: 84, category: 'Footwear', description: 'Comfortable sneakers made for casual everyday use.' },
    { id: 3, name: 'Classic Handbag', price: 72, category: 'Bags', description: 'Structured everyday bag with a polished finish.' },
    { id: 4, name: 'Studio Headphones', price: 96, category: 'Electronics', description: 'Comfortable over-ear headphones with a premium look.' },
  ];

  private nextId = 5;

  findAll() { return this.products; }

  findOne(id: number) {
    const product = this.products.find((item) => item.id === id);
    return product || { message: 'Product not found' };
  }

  create(body: any) {
    const product = {
      id: this.nextId++,
      name: body.name,
      price: Number(body.price),
      category: body.category,
      description: body.description || '',
    };
    this.products.push(product);
    return product;
  }

  update(id: number, body: any) {
    const product: any = this.products.find((item) => item.id === id);
    if (!product) return { message: 'Product not found' };
    if (body.name !== undefined) product.name = body.name;
    if (body.price !== undefined) product.price = Number(body.price);
    if (body.category !== undefined) product.category = body.category;
    if (body.description !== undefined) product.description = body.description;
    return product;
  }

  remove(id: number) {
    const index = this.products.findIndex((item) => item.id === id);
    if (index === -1) return { message: 'Product not found' };
    const deleted = this.products.splice(index, 1)[0];
    return { message: 'Product deleted', product: deleted };
  }
}
