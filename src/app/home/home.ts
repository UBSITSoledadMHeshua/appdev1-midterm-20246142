import { Component } from '@angular/core'; 
import { CommonModule } from '@angular/common'; 
import { RouterModule } from '@angular/router'; 
 
@Component({ 
  selector: 'app-home', 
  standalone: true, 
  imports: [CommonModule, RouterModule], 
  templateUrl: './home.html', 
  styleUrls: ['./home.css'] 
}) 
export class HomeComponent { 
  tips = [ 
    { icon: 'fas fa-dumbbell', title: 'Exercise Regularly', description: 'Physical activity helps reduce stress hormones and triggers endorphins.' }, 
    { icon: 'fas fa-apple-alt', title: 'Eat Healthy', description: 'Proper nutrition helps your body manage stress more effectively.' }, 
    { icon: 'fas fa-bed', title: 'Get Enough Sleep', description: 'Quality sleep is essential for stress recovery and management.' }, 
    { icon: 'fas fa-hand-holding-heart', title: 'Talk to Others', description: 'Sharing your feelings with trusted friends can reduce stress.' } 
  ]; 
} 
