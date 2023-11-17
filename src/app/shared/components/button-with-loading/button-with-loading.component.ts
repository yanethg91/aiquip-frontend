import {
  ApplicationRef,
  Component,
  ComponentFactoryResolver,
  Directive,
  ElementRef,
  EmbeddedViewRef,
  Injector,
  Input,
  NgModule,
  Renderer2,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Directive({
  selector: '[appButtonWithLoading]',
})
export class ButtonWithLoadingDirective {
  domElem: HTMLElement;

  constructor(
    private el: ElementRef,
    private componentFactoryResolver: ComponentFactoryResolver,
    private appRef: ApplicationRef,
    private injector: Injector,
    private renderer: Renderer2,
  ) {
    const componentFactory =
      this.componentFactoryResolver.resolveComponentFactory(
        SpinnerButtonComponent,
      );
    const componentRef = componentFactory.create(this.injector);
    this.appRef.attachView(componentRef.hostView);
    this.domElem = (
      componentRef.hostView as EmbeddedViewRef<SpinnerButtonComponent>
    ).rootNodes[0] as HTMLElement;
  }

  @Input()
  set appButtonWithLoading(loading: boolean) {
    if (loading) {
      this.renderer.appendChild(this.el.nativeElement, this.domElem);
      this.renderer.setAttribute(this.el.nativeElement, 'disabled', 'true');
      this.renderer.addClass(this.el.nativeElement, 'mat-button-disabled');
    } else {
      this.renderer.removeChild(this.el.nativeElement, this.domElem);
      this.renderer.removeAttribute(this.el.nativeElement, 'disabled');
      this.renderer.removeClass(this.el.nativeElement, 'mat-button-disabled');
    }
  }
}

@Component({
  selector: 'ai-spinner-button',
  styles: [
    `
      .spinner-container {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `,
  ],
  template: `
    <div class="spinner-container">
      <mat-spinner [diameter]="24"></mat-spinner>
    </div>
  `,
})
export class SpinnerButtonComponent {}

@NgModule({
  declarations: [ButtonWithLoadingDirective, SpinnerButtonComponent],
  imports: [CommonModule, MatButtonModule, MatProgressSpinnerModule],
  exports: [ButtonWithLoadingDirective],
})
export class ButtonWithLoadingModule {}
