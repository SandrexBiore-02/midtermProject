import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from "@angular/forms";


@Component({
  selector: 'app-home',
  standalone : true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  appTitle: string = 'Welcome to my Midterm Project';
  userImageUrl: string = 'https://tse4.mm.bing.net/th/id/OIP.e6pK8Lk_K8Ri1d70CPljswHaGd?pid=Api&P=0&h=180';
}
