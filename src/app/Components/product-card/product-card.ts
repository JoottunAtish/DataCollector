import { Component, Input, Output, EventEmitter } from '@angular/core';

interface StoreItem {
  title: string;
  desc: string;
  author: string;
  genre: string;
  price: number;
  isbn: string;
  stock: number;
  rating: number;
  coverImage: string;
}

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  // 1. INPUT: Receives the product data from the parent component
  @Input() item!: StoreItem;

  // 2. OUTPUT: Emits an event when the 'Add to Cart' button is clicked.
  // The event payload will be the price of the item.
  @Output() addToCart = new EventEmitter<number>();

  // Method to be called when the button is clicked. 
  // It triggers the Output event, passing the item's price.
  onAddToCart(): void {
    // Check if item exists and has a price before emitting
    if (this.item && this.item.price !== undefined) {
      this.addToCart.emit(this.item.price);
    }
  }
}
