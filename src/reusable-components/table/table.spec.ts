import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableColumn, TableComponent, TableRowData } from './table';

interface TestRow {
  id?: string;
  name: string;
  selectable: boolean;
}

describe('Table', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;
  let rows: readonly TestRow[];
  const columns: readonly TableColumn<TestRow>[] = [
    { field: 'name', header: 'Name' },
  ];

  const isSelectable = (row: TableRowData): boolean => (row as TestRow).selectable;

  function setInputs(customRows: readonly TestRow[]): void {
    fixture.componentRef.setInput('items', customRows);
    fixture.componentRef.setInput('columns', columns);
    fixture.componentRef.setInput('trackByKey', 'id');
    fixture.componentRef.setInput('selectable', true);
    fixture.componentRef.setInput('isRowSelectable', isSelectable);
  }

  function getHeaderCheckbox(): HTMLInputElement {
    return fixture.nativeElement.querySelector('thead input[type="checkbox"]') as HTMLInputElement;
  }

  function getRowCheckboxes(): HTMLInputElement[] {
    return Array.from(
      fixture.nativeElement.querySelectorAll('tbody input[type="checkbox"]'),
    ) as HTMLInputElement[];
  }

  function setCheckbox(checkbox: HTMLInputElement, checked: boolean): void {
    checkbox.checked = checked;
    checkbox.dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    component = fixture.componentInstance;

    rows = [
      { id: 'a', name: 'A', selectable: true },
      { id: 'b', name: 'B', selectable: false },
      { id: 'c', name: 'C', selectable: true },
    ];

    setInputs(rows);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('select-all', () => {
    it('should select only selectable rows', () => {
      // Arrange
      const headerCheckbox = getHeaderCheckbox();

      // Act
      setCheckbox(headerCheckbox, true);

      // Assert
      const rowCheckboxes = getRowCheckboxes();
      expect(rowCheckboxes[0].checked).toBe(true);
      expect(rowCheckboxes[1].checked).toBe(false);
      expect(rowCheckboxes[1].disabled).toBe(true);
      expect(rowCheckboxes[2].checked).toBe(true);
      expect(component.selectedCount()).toBe(2);
    });

    it('should clear all when already selected', () => {
      // Arrange
      const headerCheckbox = getHeaderCheckbox();

      // Act
      setCheckbox(headerCheckbox, true) // Select all
      setCheckbox(headerCheckbox, false); // Deselect all

      // Assert
      const rowCheckboxes = getRowCheckboxes();
      expect(rowCheckboxes[0].checked).toBe(false);
      expect(rowCheckboxes[2].checked).toBe(false);
      expect(component.selectedCount()).toBe(0);
    });

    it('should be indeterminate when selection is partial', () => {
      // Arrange
      const firstRowCheckbox = getRowCheckboxes()[0];

      // Act
      setCheckbox(firstRowCheckbox, true);

      // Assert
      const headerCheckbox = getHeaderCheckbox();
      expect(headerCheckbox.checked).toBe(false);
      expect(headerCheckbox.indeterminate).toBe(true);
    });
  });

  it('should emit selectionChange with selected rows', () => {
    // Arrange
    let latestSelection: readonly TableRowData[] = [];
    component.selectionChange.subscribe((selected) => latestSelection = selected);
    const firstRowCheckbox = getRowCheckboxes()[0];

    // Act
    setCheckbox(firstRowCheckbox, true);

    // Assert
    expect(latestSelection.length).toBe(1);
    expect((latestSelection[0] as TestRow).id).toBe('a');
  });

  it('should throw when trackByKey is missing on a row', () => {
    // Arrange
    const rowWithMissingIdField: TableRowData = { name: 'Missing Key', selectable: true };

    // Act & Assert
    expect(() => component.rowKey(rowWithMissingIdField)).toThrow();
  });
});
