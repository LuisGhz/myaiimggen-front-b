import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WelcomePage {

}
