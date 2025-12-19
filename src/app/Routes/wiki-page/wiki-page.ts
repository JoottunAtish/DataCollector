import { Component, inject } from '@angular/core';
import { MouseMovementTracker } from '../../Data/mouseMovement';
import { NgClass } from "@angular/common";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-wiki-page',
  imports: [NgClass],
  templateUrl: './wiki-page.html',
  styleUrl: './wiki-page.css',
})
export class WikiPage {
  mouseMove = inject(MouseMovementTracker)
  private router = inject(Router)

  constructor() { }

  startTracker() {
    this.mouseMove.clearData();
    this.mouseMove.startTracking();
  }
  stopTracker() {
    this.mouseMove.stopTracking();
  }

  downloadData() {
    this.mouseMove.downloadData();
  }

  continue() {
    this.hideModal('infoModal')
    this.startTracker();
  }

  showConfirmModal() {
    document.getElementById("confirmModal")?.classList.remove("hidden");
  }

  hideConfirmModal() {
    document.getElementById("confirmModal")?.classList.add("hidden");
  }

  showModal(id: string) {
    document.getElementById(id)?.classList.remove("hidden")
  }

  hideModal(id: string) {
    document.getElementById(id)?.classList.add("hidden")
  }

  saveData() {
    console.log("Saving Data and Redirecting...");
    this.mouseMove.stopTracking();
    this.mouseMove.insertDataToSupabase("wiki-page");
    
    //Reditrect to test 3
    this.router.navigate(['/survey'])
  }
}
