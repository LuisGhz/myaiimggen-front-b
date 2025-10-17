import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';

@Component({
  selector: 'app-user-layout',
  imports: [RouterOutlet, RouterLink, NzLayoutModule],
  templateUrl: './user-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserLayout {}
