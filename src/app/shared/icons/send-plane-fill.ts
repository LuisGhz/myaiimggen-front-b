import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'icon-send-plane-fill',
  imports: [],
  template: `
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      class="{{ class() }}"
    >
      <path
        fill="currentColor"
        d="M1.946 9.315c-.522-.174-.527-.455.01-.634L21.044 2.32c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8l-8 6z"
      ></path>
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SendPlaneFill {
  class = input<string | null>(null);
}
