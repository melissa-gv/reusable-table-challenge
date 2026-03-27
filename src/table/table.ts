import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FileItem } from './file-item.model';
import {TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-table',
  imports: [TitleCasePipe],
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  readonly files = input.required<readonly FileItem[]>();
}
