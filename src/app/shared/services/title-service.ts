import { effect, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ServiceNameService {
  #router = inject(Router);
  #title = inject(Title);
  #appTitle = signal('');
  #navigationSignal = signal(0);

  constructor() {
    this.#router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.#navigationSignal.update((v) => v + 1);
    });

    effect(() => {
      this.#navigationSignal();
      this.#appTitle.set(this.#title.getTitle());
    });
  }

  get appTitle() {
    return this.#appTitle.asReadonly();
  }
}
