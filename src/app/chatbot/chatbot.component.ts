import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Ajout de l'importation de HttpClient
import { Observable } from 'rxjs';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'] // Correction de "styleUrl" en "styleUrls"
})
export class ChatbotComponent {
  messages: { text: string; type: 'user' | 'bot' }[] = [];
  userInput: string = '';
  suggestions: string[] = [
    "Quelles sont les attractions à Marrakech ?",
    "Quels sont les plats typiques au Maroc ?",
    "Quelle est la meilleure période pour visiter le Maroc ?",
    "Y a-t-il des activités à faire à Fès ?",
  ];
  showSuggestions: boolean = true; // Pour contrôler l'affichage des suggestions

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    // Ajouter le message utilisateur
    this.messages.push({ text: this.userInput, type: 'user' });

    // Appeler le chatbot API
    this.http.post<any>('http://localhost:5000/predict', { question: this.userInput }).subscribe({
      next: (response) => {
        this.messages.push({ text: response.answer, type: 'bot' });
        // Masquer les suggestions après la première question
        this.showSuggestions = false;
      },
      error: () => {
        this.messages.push({ text: "Désolé, une erreur s'est produite.", type: 'bot' });
        // Masquer les suggestions après la première question
        this.showSuggestions = false;
      },
    });

    // Réinitialiser l'entrée utilisateur
    this.userInput = '';
  }

  selectSuggestion(suggestion: string) {
    this.userInput = suggestion;
    this.sendMessage();
  }
}
