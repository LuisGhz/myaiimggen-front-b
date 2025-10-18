import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, EventEmitter, Output, signal } from '@angular/core';
import { NzInputModule } from 'ng-zorro-antd/input';
import { SendPlaneFill } from '../../../../shared/icons/send-plane-fill';

@Component({
  selector: 'app-image-gen-page',
  imports: [FormsModule, NzInputModule, SendPlaneFill],
  templateUrl: './image-gen-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageGenPage {
  prompt = signal('');
  nzAutoSize = { minRows: 2, maxRows: 6 };
}
