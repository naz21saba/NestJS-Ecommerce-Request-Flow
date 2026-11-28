import { Injectable } from '@nestjs/common';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  private cart: any[] = [];
  private nextId = 1;

  constructor(private readonly productsService: ProductsService) {}

  findAll() { return this.cart; }

  add(body: any) {
    const product: any = this.productsService.findOne(Number(body.productId));
    if (!product || product.message === 'Product not found') return { message: 'Product not found' };

    const existingItem = this.cart.find((item) => item.productId === product.id);
    if (existingItem) {
      existingItem.quantity += Number(body.quantity) || 1;
      return { message: 'Cart quantity updated', item: existingItem };
    }

    const item = {
      id: this.nextId++,
      productId: product.id,
      name: product.name,
      price: product.price,
      category: product.category,
      quantity: Number(body.quantity) || 1,
    };
    this.cart.push(item);
    return { message: 'Product added to cart', item };
  }

  update(id: number, body: any) {
    const item = this.cart.find((cartItem) => cartItem.id === id);
    if (!item) return { message: 'Cart item not found' };
    if (body.quantity !== undefined) item.quantity = Number(body.quantity);
    return { message: 'Cart item updated', item };
  }

  remove(id: number) {
    const index = this.cart.findIndex((item) => item.id === id);
    if (index === -1) return { message: 'Cart item not found' };
    const deleted = this.cart.splice(index, 1)[0];
    return { message: 'Item removed from cart', item: deleted };
  }

  clearCart() { this.cart = []; }
}
