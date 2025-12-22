import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from "@angular/forms";
import { createClient } from '@supabase/supabase-js';
import { env } from '../../environment';
import { Router } from '@angular/router';
import { NgClass } from "@angular/common";
import { MouseMovementTracker } from '../../Data/mouseMovement';

@Component({
  selector: 'app-form',
  imports: [FormsModule, NgClass],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  private router = inject(Router)
  private mouseMove = inject(MouseMovementTracker)

  errMessage = ""

  toggleModal(id: string) {
    this.errMessage = "";
    let modal = document.getElementById(id)
    if (modal?.classList.contains("hidden")) {
      modal?.classList.remove("hidden")
      return null
    }
    modal?.classList.add("hidden")
    return null
  }

  async submitSurvey(myForm: NgForm) {
    if (myForm.invalid) {
      console.error('Form is invalid');
      this.errMessage = "Please fill out the form properly";
      return;
    }

    // 2. Extract values from myForm.value
    const val = myForm.value;

    const surveyPayload = {
      session_id: this.getSessionID(),
      age_group: val.ageGroup,
      it_literacy: val.it_lit,
      dominant_hand: val.dominantHand,
      current_mouse_hand: val.currentMouseHand,
      device_type: val.deviceType,
      medical_conditions: val.medicalConditions || 'None', // Default value if empty
      fatigue_level: Number(val.fatigueLevel), // Ensure it's a number for the database
      daily_usage_time: val.dailyUsageTime
    };
    // console.log(surveyPayload)

    const supabase = createClient(env.getSupabaseUrl(), env.getSupabaseAnonKey());

    const {error} = await supabase
      .from('survey_responses')
      .insert(surveyPayload)

    if (error) {
       console.error('Supabase insertion failed:', error);
       this.errMessage = "An unexpected error has occurred. Please submit again";

    } else {
      console.log("Supabase success")
      this.mouseMove.stopTracking()
      this.mouseMove.insertDataToSupabase("survey")
      this.router.navigate((['/thankyou']))
    }
  }

  getSessionID() {
    return localStorage.getItem("session_id")
  }

  startTracker() {
    this.toggleModal("Modal");
    this.mouseMove.startTracking()
  }

}
