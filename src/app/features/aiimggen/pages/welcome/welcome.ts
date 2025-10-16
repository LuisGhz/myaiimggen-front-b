import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Welcome {

}
