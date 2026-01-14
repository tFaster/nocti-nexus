import { TestBed } from '@angular/core/testing';
import { WIDGET_REGISTRY } from "@nocti-nexus/widget-model";
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: WIDGET_REGISTRY,
          useValue: {}
        }
      ]
    }).compileComponents();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.card-layout')).toBeDefined();
  });
});
