import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-thank-page',
  imports: [RouterLink],
  templateUrl: './thank-page.html',
  styleUrl: './thank-page.css',
})
export class ThankPage {
  
  destroySession(){
    localStorage.clear()
  }
}
