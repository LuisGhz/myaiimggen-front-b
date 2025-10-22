import { ChangeDetectionStrategy, Component } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  redirectToGitHubOAuth() {
    window.location.href = `${environment.apiUrl}/auth/login`;
  }
}
