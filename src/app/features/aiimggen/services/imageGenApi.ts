import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class ImageGenApi {
  #httpClient = inject(HttpClient);

  generateImage(prompt: string) {
    return this.#httpClient.post(`${environment.apiUrl}/aiimggen`, { prompt });
  }
}
