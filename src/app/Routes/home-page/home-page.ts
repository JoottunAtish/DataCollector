import { Component } from '@angular/core';
import { Modal } from '../../Default/modal/modal';

@Component({
  selector: 'app-home-page',
  imports: [Modal],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  showModal = false

}
