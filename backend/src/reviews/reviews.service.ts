import { Injectable } from '@nestjs/common';

@Injectable()
export class ReviewsService {
  private reviews = [
    { id: 1, name: 'Ayesha Khan', comment: 'The layout is simple and shopping feels really easy.', rating: 5 },
    { id: 2, name: 'Hira Ahmed', comment: 'The product cards look clean and checkout is easy to understand.', rating: 5 },
    { id: 3, name: 'Noor Fatima', comment: 'Nice responsive design on mobile and desktop.', rating: 4 },
  ];

  private nextId = 4;

  findAll() { return this.reviews; }

  create(body: any) {
    const review = { id: this.nextId++, name: body.name, comment: body.comment, rating: Number(body.rating) || 5 };
    this.reviews.push(review);
    return review;
  }

  remove(id: number) {
    const index = this.reviews.findIndex((review) => review.id === id);
    if (index === -1) return { message: 'Review not found' };
    const deleted = this.reviews.splice(index, 1)[0];
    return { message: 'Review deleted', review: deleted };
  }
}
