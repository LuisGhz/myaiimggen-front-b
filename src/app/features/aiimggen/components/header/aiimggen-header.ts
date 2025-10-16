import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NzLayoutModule } from 'ng-zorro-antd/layout';

@Component({
  selector: 'app-aiimggen-header',
  imports: [NzLayoutModule],
  templateUrl: './aiimggen-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenHeader {}
