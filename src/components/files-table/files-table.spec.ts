import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { FilesTable } from './files-table';

describe('FilesTable', () => {
  let component: FilesTable;
  let fixture: ComponentFixture<FilesTable>;

  function getSelectionLabel(): HTMLElement {
    return fixture.nativeElement.querySelector('.selection-actions span') as HTMLElement;
  }

  function getDownloadButton(): HTMLButtonElement {
    return fixture.nativeElement.querySelector('.selection-actions button') as HTMLButtonElement;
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
      imports: [FilesTable],
    }).compileComponents();

    fixture = TestBed.createComponent(FilesTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show "No files selected" initially', () => {
    // Arrange
    const label = getSelectionLabel();

    // Act & Assert
    expect(label.textContent?.trim()).toBe('No files selected');
  });

  it('should update selected-files label when rows are selected', () => {
    // Arrange
    const rowCheckboxes = getRowCheckboxes();

    // Act
    setCheckbox(rowCheckboxes[1], true);

    // Assert
    expect(getSelectionLabel().textContent?.trim()).toBe('1 file selected');

    // Act
    setCheckbox(rowCheckboxes[2], true);

    // Assert
    expect(getSelectionLabel().textContent?.trim()).toBe('2 files selected');
  });

  it('should keep download button disabled until a row is selected', () => {
    // Arrange
    const button = getDownloadButton();

    // Assert
    expect(button.disabled).toBe(true);

    // Act
    setCheckbox(getRowCheckboxes()[1], true);

    // Assert
    expect(button.disabled).toBe(false);
  });

  it('should call alert with selected device and path lines', () => {
    // Arrange
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const rowCheckboxes = getRowCheckboxes();

    // Act
    setCheckbox(rowCheckboxes[1], true);
    setCheckbox(rowCheckboxes[2], true);
    getDownloadButton().click();

    // Assert
    expect(alertSpy).toHaveBeenCalledTimes(1);
    const alertMessage = alertSpy.mock.calls[0][0] as string;
    expect(alertMessage).toContain('Device: Luigi');
    expect(alertMessage).toContain(
      'Path: \\Device\\HarddiskVolume2\\Windows\\System32\\netsh.exe',
    );
    expect(alertMessage).toContain('Device: Peach');
    expect(alertMessage).toContain(
      'Path: \\Device\\HarddiskVolume1\\Windows\\System32\\uxtheme.dll',
    );

    alertSpy.mockRestore();
  });
});
