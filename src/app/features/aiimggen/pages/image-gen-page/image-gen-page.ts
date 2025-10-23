import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ImageGenApi } from '@features/aiimggen/services/imageGenApi';
import { MessageInput } from '@features/aiimggen/components/message-input/message-input';

@Component({
  selector: 'app-image-gen-page',
  imports: [FormsModule, MessageInput],
  templateUrl: './image-gen-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageGenPage {
  #imageGenApi = inject(ImageGenApi);
  prompt = signal('');

  send() {
    this.#imageGenApi.generateImage(this.prompt()).subscribe((res) => {
      console.log(res);
    });
  }
}
