import { NgModule } from '@angular/core';
import { AiDirectiveModule } from './directives/ai-directive.module';

@NgModule({
  declarations: [],
  imports: [AiDirectiveModule],
  exports: [AiDirectiveModule],
})
export class SharedModule {}
