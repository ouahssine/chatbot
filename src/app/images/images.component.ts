import { Component } from '@angular/core';

@Component({
  selector: 'app-images',
  templateUrl: './images.component.html',
  styleUrl: './images.component.css'
})
export class ImagesComponent {

  selectedFile: File | null = null;
  progress: number | null = null;
  preview: string | null = null;

  constructor(private uploadService: UploadxService) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];

      // Preview image
      const reader = new FileReader();
      reader.onload = (e: ProgressEvent<FileReader>) => {
        this.preview = e.target?.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  uploadFile(): void {
    if (!this.selectedFile) return;

    const options: UploadxOptions = {
      endpoint: 'https://votre-backend.com/upload', // Remplacez par l'URL de votre backend
      token: 'votre-token-si-necessaire',
      metadata: { filename: this.selectedFile.name },
    };

    this.uploadService.init(options);

    this.uploadService.upload(this.selectedFile).subscribe({
      next: (event) => {
        this.progress = Math.round((event.loaded / event.total!) * 100);
      },
      error: (err) => {
        console.error('Erreur de téléchargement :', err);
        alert('Échec du téléchargement. Veuillez réessayer.');
      },
      complete: () => {
        alert('Téléchargement réussi !');
        this.resetForm();
      },
    });
  }

  resetForm(): void {
    this.selectedFile = null;
    this.progress = null;
    this.preview = null;
  }
}
