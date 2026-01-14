import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { WIDGET_REGISTRY } from "@nocti-nexus/widget-model";
import { WidgetShell } from './widget-shell';

describe('WidgetShell', () => {
  let component: WidgetShell;
  let fixture: ComponentFixture<WidgetShell>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WidgetShell],
      providers: [
        {
          provide: WIDGET_REGISTRY,
          useValue: {}
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WidgetShell);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('type', 'clock');
    fixture.componentRef.setInput('data', {});
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
