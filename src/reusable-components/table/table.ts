import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';

export interface TableColumn {
  field: string;
  header: string;
  type?: 'text' | 'select';
}

type RowKey = string | number;
type RowSelectableFn = (row: unknown) => boolean;

@Component({
  selector: 'app-table',
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  readonly items = input.required<readonly unknown[]>();
  readonly columns = input.required<readonly TableColumn[]>();
  readonly rowId = input.required<(row: unknown) => RowKey>();
  readonly isRowSelectable = input<RowSelectableFn>(() => true);

  readonly selectionChange = output<readonly unknown[]>();

  private readonly selectedKeys = signal<Set<string>>(new Set());

  readonly selectableCount = computed(() =>
    this.items().filter((row) => this.isRowSelectable()(row)).length,
  );

  readonly selectedRows = computed(() =>
    this.items().filter((row) => this.selectedKeys().has(this.rowKey(row))),
  );
  readonly hasSelectColumn = computed(() =>
    this.columns().some((column) => this.isSelectColumn(column)),
  );
  readonly selectedCount = computed(() => this.selectedRows().length);
  readonly selectedSummary = computed(() =>
    this.selectedCount() === 0 ? 'None Selected' : `Selected ${this.selectedCount()}`,
  );
  readonly isSelectAllChecked = computed(
    () => this.selectableCount() > 0 && this.selectedCount() === this.selectableCount(),
  );
  readonly isSelectAllIndeterminate = computed(
    () => this.selectedCount() > 0 && this.selectedCount() < this.selectableCount(),
  );

  constructor() {
    effect(() => {
      this.selectionChange.emit(this.selectedRows());
    });
  }

  onSelectAllChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;

    // Deselect All
    if (!checked) {
      this.selectedKeys.set(new Set());
      return;
    }

    // Select All
    const updatedSelection = new Set<string>();
    this.items().forEach((row) => {
      if (this.isRowSelectable()(row)) {
        updatedSelection.add(this.rowKey(row));
      }
    });
    this.selectedKeys.set(updatedSelection);
  }

  onRowSelectionChange(row: unknown, event: Event): void {
    if (!this.isRowSelectable()(row)) {
      return;
    }

    const checked = (event.target as HTMLInputElement).checked;
    const key = this.rowKey(row);
    const updatedSelectedKeys = new Set(this.selectedKeys());
    checked ? updatedSelectedKeys.add(key) : updatedSelectedKeys.delete(key);
    this.selectedKeys.set(updatedSelectedKeys);
  }

  isRowSelected(row: unknown): boolean {
    return this.selectedKeys().has(this.rowKey(row));
  }

  isSelectColumn(column: TableColumn): boolean {
    return column.type === 'select';
  }

  getCellDisplay(row: unknown, column: TableColumn): string {
    if (this.isSelectColumn(column)) {
      return '';
    }

    const rowRecord = row as Record<string, unknown>;
    const value = rowRecord[column.field];
    return value == null ? '' : String(value);
  }

  private rowKey(row: unknown): string {
    return String(this.rowId()(row));
  }
}
