import { ChangeDetectionStrategy, Component, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SendPlaneFill } from '@shared/icons/send-plane-fill';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
  selector: 'app-message-input',
  templateUrl: './message-input.html',
  imports: [FormsModule, NzInputModule, SendPlaneFill],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageInput {
  prompt = model.required<string>();
  nzAutoSize = { minRows: 2, maxRows: 6 };
  onSend = output<void>();

  send() {
    this.onSend.emit();
    // this.prompt.set('');
  }
}
