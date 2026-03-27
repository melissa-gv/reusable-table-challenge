import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilesTable } from './files-table';

describe('FilesTable', () => {
  let component: FilesTable;
  let fixture: ComponentFixture<FilesTable>;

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
});
