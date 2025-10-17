import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-layout',
  templateUrl: './user-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserLayout {}
