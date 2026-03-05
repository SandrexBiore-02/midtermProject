import { Component } from '@angular/core';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {
  products: Product[] = [
    {
      id: 1,
      name: 'Gaming Chair',
      category: 'Furniture',
      price: 12000,
      stock: 5,
      status: 'Limited',
      description: 'Ergonomic gaming chair with adjustable height',
      brand: 'GamerPro',
      rating: 4.5,
      supplier: 'FurniTech'
    },
    {
      id: 2,
      name: 'Smartwatch',
      category: 'Wearables',
      price: 8000,
      stock: 0,
      status: 'Out of Stock',
      description: 'Fitness tracker with heart rate monitor',
      brand: 'FitTime',
      rating: 4.2,
      supplier: 'MobileHub'
    },
    {
      id: 3,
      name: 'External Hard Drive',
      category: 'Storage',
      price: 4500,
      stock: 12,
      status: 'Available',
      description: '1TB USB 3.0 external hard drive',
      brand: 'Seagate',
      rating: 4.6,
      supplier: 'StorageWorld'
    },
    {
      id: 4,
      name: 'Wireless Earbuds',
      category: 'Audio',
      price: 3500,
      stock: 20,
      status: 'Available',
      description: 'Bluetooth 5.0 wireless earbuds with charging case',
      brand: 'Anker',
      rating: 4.4,
      supplier: 'AudioWorld'
    },
    {
      id: 5,
      name: '4K Monitor',
      category: 'Electronics',
      price: 22000,
      stock: 6,
      status: 'Available',
      description: '27 inch 4K UHD monitor with HDR support',
      brand: 'ASUS',
      rating: 4.7,
      supplier: 'ScreenTech'
    },
    {
      id: 6,
      name: 'Mechanical Pencil',
      category: 'Stationery',
      price: 150,
      stock: 50,
      status: 'Available',
      description: '0.5mm precision mechanical pencil',
      brand: 'Pentel',
      rating: 4.3,
      supplier: 'OfficeHub'
    },
    {
      id: 7,
      name: 'Office Desk',
      category: 'Furniture',
      price: 9500,
      stock: 2,
      status: 'Limited',
      description: 'Wooden office desk with drawers',
      brand: 'HomeOffice',
      rating: 4.5,
      supplier: 'FurniTech'
    },
    {
      id: 8,
      name: 'Action Camera',
      category: 'Electronics',
      price: 15000,
      stock: 8,
      status: 'Available',
      description: 'Waterproof 4K action camera',
      brand: 'GoPro',
      rating: 4.6,
      supplier: 'CameraWorld'
    },
    {
      id: 9,
      name: 'Portable Charger',
      category: 'Accessories',
      price: 1200,
      stock: 0,
      status: 'Out of Stock',
      description: '10000mAh power bank with fast charging',
      brand: 'Xiaomi',
      rating: 4.4,
      supplier: 'MobileHub'
    },
    {
      id: 10,
      name: 'Desk Lamp',
      category: 'Furniture',
      price: 800,
      stock: 15,
      status: 'Available',
      description: 'LED desk lamp with adjustable brightness',
      brand: 'Philips',
      rating: 4.2,
      supplier: 'HomeTech'
    }
  ];

  selectedProduct: Product | null = null;
  showModal: boolean = false;

  viewProductDetails(product: Product) {
    this.selectedProduct = product;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}