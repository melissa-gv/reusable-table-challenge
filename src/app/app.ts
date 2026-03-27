import { Component } from '@angular/core';
import { FilesTable } from '../components/files-table/files-table';

@Component({
  selector: 'app-root',
  imports: [FilesTable],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
