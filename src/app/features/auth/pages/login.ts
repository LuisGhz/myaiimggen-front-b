import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent implements OnInit {
  #activatedRoute = inject(ActivatedRoute);
  errorMessage = signal('');

  ngOnInit(): void {
    this.#activatedRoute.queryParams.subscribe((params) => {
      const errorMessage = params['errorMessage'];
      if (errorMessage) this.errorMessage.set(errorMessage);
    });
  }

  redirectToGitHubOAuth() {
    window.location.href = `${environment.apiUrl}/auth/login`;
  }
}
