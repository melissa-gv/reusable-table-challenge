import { Component, signal } from '@angular/core';
import { TableColumn, TableComponent } from '../../reusable-components/table/table';
import { FileItem } from './file-item.model';

@Component({
  selector: 'app-files-table',
  imports: [TableComponent],
  templateUrl: './files-table.html',
  styleUrl: './files-table.scss',
})
export class FilesTable {
  readonly files: readonly FileItem[] = [
    { name: 'smss.exe', device: 'Mario', path: '\\Device\\HarddiskVolume2\\Windows\\System32\\smss.exe', status: 'scheduled' },
    { name: 'netsh.exe', device: 'Luigi', path: '\\Device\\HarddiskVolume2\\Windows\\System32\\netsh.exe', status: 'available' },
    { name: 'uxtheme.dll', device: 'Peach', path: '\\Device\\HarddiskVolume1\\Windows\\System32\\uxtheme.dll', status: 'available' },
    { name: 'aries.sys', device: 'Daisy', path: '\\Device\\HarddiskVolume1\\Windows\\System32\\aries.sys', status: 'scheduled' },
    { name: 'cryptbase.dll', device: 'Yoshi', path: '\\Device\\HarddiskVolume1\\Windows\\System32\\cryptbase.dll', status: 'scheduled' },
    { name: '7za.exe', device: 'Toad', path: '\\Device\\HarddiskVolume1\\temp\\7za.exe', status: 'scheduled' },
  ];

  readonly columns: readonly TableColumn[] = [
    { field: 'select', header: 'Select', type: 'select' },
    { field: 'name', header: 'Name' },
    { field: 'device', header: 'Device' },
    { field: 'path', header: 'Path' },
    { field: 'status', header: 'Status' },
  ];

  readonly fileRowId = (row: unknown): string => (row as FileItem).path;

  readonly isFileAvailable = (row: unknown): boolean =>
    (row as FileItem).status === 'available';

  readonly selectedFiles = signal<readonly FileItem[]>([]);

  onSelectionChange(selectedRows: readonly unknown[]): void {
    this.selectedFiles.set(selectedRows as readonly FileItem[]);
  }

  onDownloadSelected(): void {
    const message = this.selectedFiles()
      .map((file) => `Device: ${file.device} \nPath: ${file.path}`)
      .join('\n \n');

    alert(message);
  }
}
