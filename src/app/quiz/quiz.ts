import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './quiz.html',
  styleUrls: ['./quiz.css']
})
export class QuizComponent implements OnInit, OnDestroy {
  questions = [
    {
      text: "Which of the following is NOT a recommended strategy for dealing with stress?",
      options: ["Exercise regularly", "Eat healthy foods", "Get enough sleep", "All of the above"],
      correct: 3,
      explanation: "All of these are actually recommended! Exercise, healthy eating, and adequate sleep are all proven stress management techniques."
    },
    {
      text: "What are some ways to reduce stress in your life?",
      options: ["Take breaks throughout the day", "Set priorities and deadlines", "Avoid multitasking", "All of the above"],
      correct: 3,
      explanation: "Taking breaks, setting priorities, and focusing on one task at a time are all effective stress reduction strategies."
    },
    {
      text: "How can you help yourself cope with stress?",
      options: ["Talk to friends and family", "Seek professional help", "Both A and B", "None of the above"],
      correct: 2,
      explanation: "Both talking to loved ones and seeking professional help are valuable coping mechanisms for managing stress."
    },
    {
      text: "What is the best way to deal with stress?",
      options: ["Identify the source of stress", "Make changes to your lifestyle", "Both A and B", "None of the above"],
      correct: 2,
      explanation: "Identifying stress sources and making lifestyle changes work together to effectively manage stress."
    },
    {
      text: "What is the most effective way to manage stress?",
      options: ["Exercise regularly", "Eat healthy foods", "Get enough sleep", "All of the above"],
      correct: 3,
      explanation: "A combination of regular exercise, healthy eating, and adequate sleep provides the most effective stress management."
    }
  ];

  answers: number[] = new Array(5).fill(-1);
  showResults = false;
  score = 0;
  currentIndex = 0;
  showExplanation = false;
  
  timerEnabled = true;
  timeRemaining = 300;
  timerInterval: any;
  userName = '';
  showNamePrompt = true;
  quizHistory: any[] = [];
  darkMode = false;
  showConfetti = false;

  ngOnInit() {
    this.loadQuizHistory();
    this.loadDarkMode();
  }

  ngOnDestroy() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  startQuiz() {
    if (!this.userName.trim()) {
      alert('Please enter your name to start');
      return;
    }
    this.showNamePrompt = false;
    if (this.timerEnabled) {
      this.startTimer();
    }
  }

  startTimer() {
    this.timerInterval = setInterval(() => {
      if (this.timeRemaining > 0 && !this.showResults) {
        this.timeRemaining--;
        if (this.timeRemaining === 0) {
          alert("Time's up! Submitting your quiz...");
          this.submitQuiz();
        }
      }
    }, 1000);
  }

  formatTime(): string {
    const minutes = Math.floor(this.timeRemaining / 60);
    const seconds = this.timeRemaining % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  getTimerColor(): string {
    if (this.timeRemaining < 60) return '#dc3545';
    if (this.timeRemaining < 120) return '#ffc107';
    return '#28a745';
  }

  getLetter(index: number): string {
    return ['A', 'B', 'C', 'D'][index];
  }

  getProgress(): number {
    const answered = this.answers.filter(a => a !== -1).length;
    return (answered / this.questions.length) * 100;
  }

  getAnsweredCount(): number {
    return this.answers.filter(a => a !== -1).length;
  }

  nextQuestion() {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.showExplanation = false;
    }
  }

  previousQuestion() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.showExplanation = false;
    }
  }

  toggleExplanation() {
    this.showExplanation = !this.showExplanation;
  }

  submitQuiz() {
    if (this.answers.some(a => a === -1)) {
      alert(`Please answer all questions. You've answered ${this.getAnsweredCount()} out of ${this.questions.length}.`);
      return;
    }
    
    if (this.timerInterval) clearInterval(this.timerInterval);
    
    this.showResults = true;
    this.score = 0;
    for (let i = 0; i < this.questions.length; i++) {
      if (this.answers[i] === this.questions[i].correct) {
        this.score++;
      }
    }
    
    if (this.score === this.questions.length) {
      this.showConfetti = true;
      setTimeout(() => { this.showConfetti = false; }, 3000);
    }
    
    this.saveQuizResult();
  }

  saveQuizResult() {
    const result = {
      name: this.userName,
      score: this.score,
      total: this.questions.length,
      percentage: (this.score / this.questions.length) * 100,
      date: new Date().toLocaleString(),
      timeSpent: 300 - this.timeRemaining
    };
    this.quizHistory.unshift(result);
    if (this.quizHistory.length > 5) this.quizHistory.pop();
    localStorage.setItem('quizHistory', JSON.stringify(this.quizHistory));
  }

  loadQuizHistory() {
    const saved = localStorage.getItem('quizHistory');
    if (saved) this.quizHistory = JSON.parse(saved);
  }

  resetQuiz() {
    this.answers = new Array(5).fill(-1);
    this.showResults = false;
    this.score = 0;
    this.currentIndex = 0;
    this.showExplanation = false;
    this.timeRemaining = 300;
    this.showNamePrompt = true;
    this.userName = '';
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  getScoreMessage(): string {
    const percentage = (this.score / this.questions.length) * 100;
    if (percentage === 100) return "🌟 Perfect Score! You're a stress management expert! 🌟";
    if (percentage >= 80) return "👍 Excellent! You know a lot about stress management! 👍";
    if (percentage >= 60) return "📚 Good work! Keep learning about stress management! 📚";
    if (percentage >= 40) return "💪 Not bad! Review the answers to learn more! 💪";
    return "🌱 Keep learning! Stress management is important for your health! 🌱";
  }

  getScoreEmoji(): string {
    const percentage = (this.score / this.questions.length) * 100;
    if (percentage === 100) return '🏆';
    if (percentage >= 80) return '🎉';
    if (percentage >= 60) return '📚';
    if (percentage >= 40) return '💪';
    return '🌱';
  }

  // Add this missing method
  getCurrentDate(): string {
    return new Date().toLocaleDateString();
  }

  shareResults() {
    const percentage = ((this.score / this.questions.length) * 100).toFixed(1);
    const message = `I scored ${this.score}/${this.questions.length} (${percentage}%) on the Stress Management Quiz! ${this.getScoreMessage()}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'My Quiz Result',
        text: message
      });
    } else {
      navigator.clipboard.writeText(message);
      alert('Results copied to clipboard! Share with friends! 📋');
    }
  }

  downloadCertificate() {
    const content = `
╔══════════════════════════════════════════════════════════╗
║         STRESS MANAGEMENT CERTIFICATE                    ║
╚══════════════════════════════════════════════════════════╝

This certifies that

                    ${this.userName.toUpperCase()}

has successfully completed the Stress Management Quiz

                    Score: ${this.score}/${this.questions.length}
                    Percentage: ${((this.score / this.questions.length) * 100).toFixed(1)}%
                    
                    ${this.getScoreMessage()}

                    Date: ${new Date().toLocaleDateString()}
                    Time: ${new Date().toLocaleTimeString()}

╔══════════════════════════════════════════════════════════╗
║         Keep managing stress effectively!                ║
╚══════════════════════════════════════════════════════════╝
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `stress_certificate_${this.userName}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    alert('Certificate downloaded! 🎓');
  }

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark-mode', this.darkMode);
    localStorage.setItem('darkMode', JSON.stringify(this.darkMode));
  }

  loadDarkMode() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      this.darkMode = true;
      document.body.classList.add('dark-mode');
    }
  }

  toggleTimer() {
    this.timerEnabled = !this.timerEnabled;
    if (!this.timerEnabled && this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  getProgressColor(): string {
    const progress = this.getProgress();
    if (progress === 100) return '#28a745';
    if (progress >= 50) return '#667eea';
    return '#764ba2';
  }
}