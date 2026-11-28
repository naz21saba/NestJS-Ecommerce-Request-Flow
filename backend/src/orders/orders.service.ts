import { Injectable } from '@nestjs/common';
import { CartService } from '../cart/cart.service';

@Injectable()
export class OrdersService {
  private orders: any[] = [];
  private nextId = 1;

  constructor(private readonly cartService: CartService) {}

  findAll() { return this.orders; }

  checkout(body: any) {
    const cartItems = this.cartService.findAll();
    if (cartItems.length === 0) return { message: 'Cart is empty' };

    let subtotal = 0;
    cartItems.forEach((item) => { subtotal += item.price * item.quantity; });

    const order = {
      id: this.nextId++,
      customerName: body.customerName,
      address: body.address,
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      shipping: 10,
      tax: 8,
      total: subtotal + 18,
      status: 'Placed',
    };

    this.orders.push(order);
    this.cartService.clearCart();
    return { message: 'Order placed successfully', order };
  }
}
