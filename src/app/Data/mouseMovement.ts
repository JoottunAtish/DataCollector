import { createClient } from "@supabase/supabase-js";
import { env } from "../environment";
import { HostListener, Injectable } from "@angular/core";


interface MouseData {
    time: number; // Timestamp relative to the start of tracking (in milliseconds)
    x: number;    // Mouse X coordinate
    y: number;    // Mouse Y coordinate
}

@Injectable({
    providedIn: 'root'
})
export class MouseMovementTracker {
    private trackingData: MouseData[];
    private startTime: number;
    private isTracking: boolean;

    constructor() {
        this.trackingData = [];
        this.startTime = 0;
        this.isTracking = false;

        document.addEventListener('mousemove', (event) => {
            this.onMouseMove(event);
        });
    }

    onMouseMove(event: MouseEvent): void {
        // console.log("MOUSE MOVE DETECTED", event.clientX, event.clientY);
        if (this.isTracking) {
            const currentTime = performance.now();
            const relativeTime = Math.round(currentTime - this.startTime);

            this.trackingData.push({
                time: relativeTime,
                x: event.clientX,
                y: event.clientY
            });
        }
    }

    toggleTracking(): void {
        if (this.isTracking) {
            this.stopTracking();
        } else {
            this.startTracking();
        }
    }

    startTracking(): void {
        this.trackingData = [];
        this.startTime = performance.now();
        this.isTracking = true;
        console.log('Tracking started.');
    }

    stopTracking(): void {
        this.isTracking = false;
        console.log(`Tracking stopped. Total points: ${this.trackingData.length}`);
    }

    // --- UPDATED Data Management: JSON EXPORT ---

    downloadData(): void {
        if (this.trackingData.length === 0) {
            alert('No data to download.');
            return;
        }

        // 1. Convert the JavaScript array into a JSON string
        //   - JSON.stringify() handles the conversion
        //   - The third argument (2) is optional but formats the JSON with an indent of 2 spaces, making it human-readable.
        const jsonContent = JSON.stringify(this.trackingData, null, 2);

        // 2. Create a Blob with the correct MIME type for JSON
        const blob = new Blob([jsonContent], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        // 3. Create a temporary download link and trigger the download
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'mouse_movement_data.json');

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log('Data downloaded as JSON.');
    }


    async insertDataToSupabase(eventType: String) {
        const data = this.trackingData
        const sessionId = localStorage.getItem("session_id")

        if (data.length === 0) {
            console.error('No data to insert into Supabase.');
            return;
        }
        console.log(`Simulating insertion of ${data.length} records into Supabase for session: ${sessionId}`);

        // Format the data to exactly match the PostgreSQL table column names
        const formattedData = data.map(point => ({
            session_id: sessionId,       // uuid
            time_ms: point.time,         // integer
            x_position: point.x,         // integer
            y_position: point.y,         // integer
            // event_type is intentionally excluded
            simSite: eventType         // additional field to identify the simulation site
        }));

        const supabase = createClient(env.getSupabaseUrl(), env.getSupabaseAnonKey());
        // 4. PRODUCTION CODE USING SUPABASE CLIENT

        const { error } = await supabase
            .from('mouse_movements')
            .insert(formattedData);

        if (error) {
            console.error('Supabase insertion failed:', error);
            this.stopTracking();
            this.clearData();

        } else {
            console.log('Supabase insertion successful.');
            this.stopTracking();
            this.clearData();
        }

    }

    clearData(): void {
        this.trackingData = [];
        console.log('Tracking data cleared.');
    }

    ngOnDestroy(): void {
        this.stopTracking();
    }

    getTrackingStatus(){
        return this.isTracking;
    }
}