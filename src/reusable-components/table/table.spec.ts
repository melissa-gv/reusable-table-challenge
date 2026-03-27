import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableComponent } from './table';

describe('Table', () => {
  let component: TableComponent;
  let fixture: ComponentFixture<TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TableComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableComponent);
    fixture.componentRef.setInput('items', []);
    fixture.componentRef.setInput('columns', []);
    fixture.componentRef.setInput('trackByKey', 'id');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
