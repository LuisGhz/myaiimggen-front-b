import { ChangeDetectionStrategy, Component, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvailableAIModel } from '@features/aiimggen/models/available-ai-model.model';
import { SendPlaneFill } from '@shared/icons/send-plane-fill';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';

@Component({
  selector: 'app-message-input',
  templateUrl: './message-input.html',
  imports: [FormsModule, NzInputModule, NzSelectModule, SendPlaneFill],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessageInput {
  prompt = model.required<string>();
  aiModel = model('GPT-1-mini');
  nzAutoSize = { minRows: 2, maxRows: 6 };
  availableAIModels = signal<AvailableAIModel[]>([
    {
      value: 'GPT-1',
      name: 'GPT 1',
    },
    {
      value: 'GPT-1-mini',
      name: 'GPT 1 mini',
    },
  ]);
  onSend = output<void>();

  send() {
    this.onSend.emit();
    // this.prompt.set('');
  }
}
