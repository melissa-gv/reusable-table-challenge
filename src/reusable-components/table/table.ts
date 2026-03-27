import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';

export type TableRowData = object;
type RowSelectableFn = (row: TableRowData) => boolean;

export interface TableColumn<T extends object> {
  field: Extract<keyof T, string>;
  header: string;
}

@Component({
  selector: 'app-table',
  templateUrl: './table.html',
  styleUrl: './table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableComponent {
  readonly items = input.required<readonly TableRowData[]>();
  readonly columns = input.required<readonly TableColumn<any>[]>();
  readonly trackByKey = input.required<string>();
  readonly selectable = input(false);
  readonly isRowSelectable = input<RowSelectableFn>(() => true);

  readonly selectionChange = output<readonly TableRowData[]>();

  private readonly selectedKeys = signal<Set<string>>(new Set());

  readonly selectableCount = computed(() =>
    !this.selectable()
      ? 0
      : this.items().filter((row) => this.isRowSelectable()(row)).length,
  );

  readonly selectedRows = computed(() =>
    !this.selectable()
      ? []
      : this.items().filter((row) => this.selectedKeys().has(this.rowKey(row))),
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
    if (!this.selectable()) {
      return;
    }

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

  onRowSelectionChange(row: TableRowData, event: Event): void {
    if (!this.selectable()) {
      return;
    }

    if (!this.isRowSelectable()(row)) {
      return;
    }

    const checked = (event.target as HTMLInputElement).checked;
    const key = this.rowKey(row);
    const updatedSelectedKeys = new Set(this.selectedKeys());
    checked ? updatedSelectedKeys.add(key) : updatedSelectedKeys.delete(key);
    this.selectedKeys.set(updatedSelectedKeys);
  }

  isRowSelected(row: TableRowData): boolean {
    return this.selectedKeys().has(this.rowKey(row));
  }

  getCellDisplay(row: TableRowData, column: TableColumn<any>): string {
    const rowRecord = row as Record<string, unknown>;
    const value = rowRecord[column.field as string];
    return value == null ? '' : String(value);
  }

  rowKey(row: TableRowData): string {
    const rowRecord = row as Record<string, unknown>;
    const key = rowRecord[this.trackByKey()]
    return key == null ? '' : String(key);
  }
}
