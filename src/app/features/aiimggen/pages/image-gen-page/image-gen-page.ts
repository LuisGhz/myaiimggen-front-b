import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { NzInputModule } from 'ng-zorro-antd/input';
import { SendPlaneFill } from '@shared/icons/send-plane-fill';
import { ImageGenApi } from '@features/aiimggen/services/imageGenApi';

@Component({
  selector: 'app-image-gen-page',
  imports: [FormsModule, NzInputModule, SendPlaneFill],
  templateUrl: './image-gen-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageGenPage {
  #imageGenApi = inject(ImageGenApi);
  prompt = signal('');
  nzAutoSize = { minRows: 2, maxRows: 6 };

  send() {
    this.#imageGenApi.generateImage(this.prompt()).subscribe(res => {
      console.log(res);
    });
  }
}
