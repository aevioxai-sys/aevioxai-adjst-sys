import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AiAssistant } from './ai-assistant';

describe('AiAssistant', () => {
  let component: AiAssistant;
  let fixture: ComponentFixture<AiAssistant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiAssistant],
    }).compileComponents();

    fixture = TestBed.createComponent(AiAssistant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should be closed by default', () => {
    expect(component.isOpen()).toBeFalsy();
  });

  it('should open chat when openChat() is called', () => {
    component.openChat();
    expect(component.isOpen()).toBeTruthy();
  });

  it('should close chat when closeChat() is called', () => {
    component.openChat();
    expect(component.isOpen()).toBeTruthy();
    component.closeChat();
    expect(component.isOpen()).toBeFalsy();
  });

  it('should toggle chat when toggleChat() is called', () => {
    component.toggleChat();
    expect(component.isOpen()).toBeTruthy();
    component.toggleChat();
    expect(component.isOpen()).toBeFalsy();
  });
});
