import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { ServiceNameService } from '../../../../shared/services/title-service';

@Component({
  selector: 'app-aiimggen-header',
  imports: [NzLayoutModule],
  templateUrl: './aiimggen-header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AIImgGenHeader {
  #titleService = inject(ServiceNameService);
  $title = this.#titleService.appTitle;
}
