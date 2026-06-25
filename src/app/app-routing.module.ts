import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AngularHomeComponent } from './ANGULAR/angular-home/angular-home.component';
import { AppComponent } from './app.component';
import { SqlComponent } from './sql/sql.component';
import { JavaScriptComponent } from './java-script/java-script.component';
import { CssComponent } from './css/css.component';
import { DirectivesComponent } from './ANGULAR/directives/directives.component';
import { TemplatesComponent } from './ANGULAR/templates/templates.component';
import { RoutingComponent } from './ANGULAR/routing/routing.component';
import { ComponentCommunicationComponent } from './ANGULAR/component-communication/component-communication.component';
import { PipeComponent } from './ANGULAR/pipe/pipe.component';
import { ServicesDependencyInjectionComponent } from './ANGULAR/services-dependency-injection/services-dependency-injection.component';
import { HttpClientComponent } from './ANGULAR/http-client/http-client.component';
import { MOCKAPIComponent } from './ANGULAR/mock-api/mock-api.component';
import { HomePageComponent } from './home-page/home-page.component';
import { LOGINComponent } from './login/login.component';
import { DataBindingComponent } from './ANGULAR/data-binding/data-binding.component';
import { FormsComponent } from './ANGULAR/forms/forms.component';
import { BootStrapComponent } from './ANGULAR/boot-strap/boot-strap.component';
import { ProfileComponent } from './ANGULAR/component-communication/profile/profile.component';
import { HTMLComponent } from './html/html.component';
import { RxJsComponent } from './ANGULAR/rx-js/rx-js.component';
import { ObservableComponent } from './ANGULAR/rx-js/observable/observable.component';
import { ObserverComponent } from './ANGULAR/rx-js/observer/observer.component';
import { SubscriptionComponent } from './ANGULAR/rx-js/subscription/subscription.component';
import { OperatorsComponent } from './ANGULAR/rx-js/operators/operators.component';
import { SubjectComponent } from './ANGULAR/rx-js/subject/subject.component';
import { SchedulerComponent } from './ANGULAR/rx-js/scheduler/scheduler.component';

const routes: Routes = [
  // { path: '**', component: HomePageComponent },  
  { path: '', redirectTo: 'home-page', pathMatch: 'full' },
  { path: 'home-page', component: HomePageComponent },
  // { path: 'boot-strap', component: BootStrapComponent },
  { path: 'html', component: HTMLComponent },
  // { path: 'css', component: CssComponent },
  // { path: 'java-script', component: JavaScriptComponent },
  // { path: 'sql', component: SqlComponent },
  { path: 'login', component: LOGINComponent },

  // ANGULAR FOLDER ROUTING
  { path: 'ANGULAR/angular-home', component: AngularHomeComponent },
  { path: 'ANGULAR/data-binding', component: DataBindingComponent },
  { path: 'ANGULAR/routing', component: RoutingComponent },
  { path: 'ANGULAR/directives', component: DirectivesComponent },
  { path: 'ANGULAR/templates', component: TemplatesComponent },
  { path: 'ANGULAR/component-communicationi', component: ComponentCommunicationComponent },
  { path: 'ANGULAR/pipe', component: PipeComponent },
  { path: 'ANGULAR/forms', component: FormsComponent },
  { path: 'ANGULAR/services-dependency-injection', component: ServicesDependencyInjectionComponent },
  { path: 'ANGULAR/http-client', component: HttpClientComponent },
  { path: 'ANGULAR/mock-api', component: MOCKAPIComponent },
  { path: 'ANGULAR/rx-js', component: RxJsComponent },
  { path: 'ANGULAR/boot-strap', component: BootStrapComponent },
  { path: 'app-profile', component: ProfileComponent },

  // ✅ Direct Routing (No Child)
  { path: 'ANGULAR/rx-js/observable', component: ObservableComponent },
  { path: 'ANGULAR/rx-js/observer', component: ObserverComponent },
  { path: 'ANGULAR/rx-js/operators', component: OperatorsComponent },
  { path: 'ANGULAR/rx-js/subscription', component: SubscriptionComponent },
  { path: 'ANGULAR/rx-js/subject', component: SubjectComponent },
  { path: 'ANGULAR/rx-js/scheduler', component: SchedulerComponent }

  

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
