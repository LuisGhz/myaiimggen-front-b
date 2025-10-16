import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-aiimggen-sider',
  imports: [RouterLink],
  templateUrl: './aiimggen-sider.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenSider {}
