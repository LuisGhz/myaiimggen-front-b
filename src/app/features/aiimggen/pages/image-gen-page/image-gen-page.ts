import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
  selector: 'app-image-gen-page',
  imports: [FormsModule, NzInputModule],
  templateUrl: './image-gen-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageGenPage {
  prompt = signal('');
  nzAutoSize = { minRows: 2, maxRows: 6 };
}
