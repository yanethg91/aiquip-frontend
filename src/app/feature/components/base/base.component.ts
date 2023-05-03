import {
  ChangeDetectorRef,
  Component,
  HostBinding,
  Input,
  OnDestroy,
  AfterContentChecked,
} from '@angular/core';
import { MediaMatcher } from '@angular/cdk/layout';
import { OverlayContainer } from '@angular/cdk/overlay';

@Component({
  selector: 'ai-base',
  templateUrl: './base.component.html',
  styleUrls: ['./base.component.scss'],
})
export class BaseComponent implements OnDestroy, AfterContentChecked {
  @HostBinding('class') className = '';
  @Input() theme: boolean | undefined;
  mobileQuery: MediaQueryList;

  private readonly _mobileQueryListener: () => void;

  constructor(
    media: MediaMatcher,
    public overlay: OverlayContainer,
    private change: ChangeDetectorRef
  ) {
    this.mobileQuery = media.matchMedia('(min-width: 768px)');
    this._mobileQueryListener = () => change.detectChanges();
    this.mobileQuery.addEventListener('change', this._mobileQueryListener);
  }

  ngAfterContentChecked(): void {
    this.change.detectChanges();
  }

  ngOnDestroy(): void {
    this.mobileQuery.removeEventListener('change', this._mobileQueryListener);
  }

  changeClassName(state: string): void {
    this.className = state;
  }
}
