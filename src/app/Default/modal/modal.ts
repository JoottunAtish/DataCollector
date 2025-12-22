import { Component, EventEmitter, input, output, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { env } from "../../environment";
import { Router } from '@angular/router';
import { NgClass } from "@angular/common";

@Component({
  selector: 'app-modal',
  imports: [FormsModule, NgClass],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class Modal {
  constructor(private router: Router) {}
  private ServersecretKey = env.getSecretKey()
  userKey = "";
  errMsg = "";

  @Output() onConfirm = new EventEmitter<string>();
  @Output() onCancel = new EventEmitter<void>();

  confirm() {
    if (this.userKey == this.ServersecretKey){
      localStorage.setItem("key", this.userKey)
      localStorage.setItem("session_id", crypto.randomUUID())
      this.errMsg = "";
      this.router.navigate(['/store'])

    } else {
      this.errMsg = "Wrong Passkey!"
      localStorage.setItem("key", this.userKey)

    }
  }

  cancel() {
    this.onCancel.emit();
  }
}
