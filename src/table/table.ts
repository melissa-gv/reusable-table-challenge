import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FileItem } from './file-item.model';

@Component({
  selector: 'app-table',
  imports: [],
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  readonly files = input.required<readonly FileItem[]>();
}
