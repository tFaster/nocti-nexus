import { type ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ClockComponent } from './clock.component';

describe('ClockComponent', () => {
  let component: ClockComponent;
  let fixture: ComponentFixture<ClockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClockComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ClockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display date and time', () => {
    const dateElement = fixture.debugElement.query(By.css('.date'));
    const timeElement = fixture.debugElement.query(By.css('.time'));

    expect(dateElement).toBeTruthy();
    expect(timeElement).toBeTruthy();
    expect(dateElement.nativeElement.textContent).toBeTruthy();
    expect(timeElement.nativeElement.textContent).toBeTruthy();
  });
});
