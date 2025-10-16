import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { AIImgGenHeader } from '../../components/header/aiimggen-header';
import { AIImgGenSider } from '../../components/sider/aiimggen-sider';

@Component({
  selector: 'app-aiimggen-layout',
  imports: [RouterOutlet, NzLayoutModule, AIImgGenHeader, AIImgGenSider],
  templateUrl: './aiimggen-layout.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiimggenLayout {}
