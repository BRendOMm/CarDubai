import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { CartList } from '../service/cart-list';
import { ProductsApi } from '../service/products-api';

declare const Swal: any;

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, NgFor],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css']
})
export class Homepage {
  constructor(private cartList:CartList,private productsApi:ProductsApi) {
  }
  async ngOnInit(){
    this.apiProducts = await this.productsApi.getApiProduct();
  }
  apiProducts: any[] = [];
  products: any[] = [
    {
  id: 1,
  name: "Toyota Camry 2023",
  description: "A reliable midsize sedan with modern features and excellent fuel efficiency.",
  price: 27999,
  imageUrl: "https://mkt-vehicleimages-prd.autotradercdn.ca/photos/chrome/Expanded/White/2023TOC020001/2023TOC02000101.jpg"
},
{
  id: 2,
  name: "Honda Civic 2023",
  description: "Sporty compact car with advanced safety technology and stylish design.",
  price: 24999,
  imageUrl: "https://s3-us-west-2.amazonaws.com/static.izmocars.com/vehicleimages/webp/640x480/dealers/vauto/2HGFE2F21TH512075_1.webp"
},
{
  id: 3,
  name: "Ford Mustang GT",
  description: "Iconic muscle car with powerful V8 engine and aggressive styling.",
  price: 45999,
  imageUrl: "https://www.hdwallpapers.in/download/adro_ford_mustang_coupe_car_white_background_4k_hd_cars-1920x1080.jpg"
},
{
  id: 4,
  name: "Tesla Model 3",
  description: "Fully electric sedan with long range, autopilot, and sleek minimalist interior.",
  price: 39999,
  imageUrl: "https://img.freepik.com/premium-photo/red-attractive-tesla-model-3-white-png-transparent-background_94628-51101.jpg"
}

  ];
  count = 0;
  showBtn = false;

  



  // clearAllOrders() {
  //   Swal.fire({
  //     title: "Are you sure?",
  //     text: "You won't be able to revert this!",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonColor: "#3085d6",
  //     cancelButtonColor: "#d33",
  //     confirmButtonText: "Yes, delete it!"
  //   }).then((result: any) => {
  //     if (result.isConfirmed) {
  //       this.showBtn = false;
  //       this.products.forEach(product => {
  //         product.count = 0;
  //       });
  //       Swal.fire({
  //         title: "Deleted!",
  //         text: "Your file has been deleted.",
  //         icon: "success"
  //       });
  //     }
  //   });
  // }

  onAdd(item: any) {
    // Play sound on button click
    // this.clickSound.play().catch((e) => {
    //   console.error("Failed to play sound:", e);
    // });
    this.cartList.getCart(item);

    Swal.fire({
      toast: true,
      position: 'top',
      icon: 'success',
      title: `បានទិញ ${item.name} `,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    });
  }
}
