import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataBindingComponent } from './ANGULAR/data-binding/data-binding.component';
import { PipeComponent } from './ANGULAR/pipe/pipe.component';
import { RoutingComponent } from './ANGULAR/routing/routing.component';
import { DirectivesComponent } from './ANGULAR/directives/directives.component';
import { TemplatesComponent } from './ANGULAR/templates/templates.component';
import { ServicesDependencyInjectionComponent } from './ANGULAR/services-dependency-injection/services-dependency-injection.component';
import { HttpClientComponent } from './ANGULAR/http-client/http-client.component';
import { FormsComponent } from './ANGULAR/forms/forms.component';
import { LazyLoadingComponent } from './ANGULAR/lazy-loading/lazy-loading.component';
import { MOCKAPIComponent } from './ANGULAR/mock-api/mock-api.component';
import { ComponentCommunicationComponent } from './ANGULAR/component-communication/component-communication.component';
import { AngularHomeComponent } from './ANGULAR/angular-home/angular-home.component';
import { LOGINComponent } from './login/login.component';
import { RouterModule } from '@angular/router';
import { HTMLComponent } from './html/html.component';
import { CssComponent } from './css/css.component';
import { JavaScriptComponent } from './java-script/java-script.component';
import { SqlComponent } from './sql/sql.component';
import { HomePageComponent } from './home-page/home-page.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ProfileComponent } from './ANGULAR/component-communication/profile/profile.component';
import { ObserverComponent } from './ANGULAR/rx-js/observer/observer.component';
import { OperatorsComponent } from './ANGULAR/rx-js/operators/operators.component';
import { SubscriptionComponent } from './ANGULAR/rx-js/subscription/subscription.component';
import { SubjectComponent } from './ANGULAR/rx-js/subject/subject.component';
import { SchedulerComponent } from './ANGULAR/rx-js/scheduler/scheduler.component';
import { ObservableComponent } from './ANGULAR/rx-js/observable/observable.component';


@NgModule({
  declarations: [
    AppComponent,
    DataBindingComponent,
    PipeComponent,
    RoutingComponent,
    DirectivesComponent,
    TemplatesComponent,
    ServicesDependencyInjectionComponent,
    HttpClientComponent,
    FormsComponent,
    LazyLoadingComponent,
    MOCKAPIComponent,
    ComponentCommunicationComponent,
    AngularHomeComponent,
    LOGINComponent,
    HTMLComponent,
    CssComponent,
    JavaScriptComponent,
    SqlComponent,
    HomePageComponent,
    ProfileComponent,
    ObserverComponent,
    OperatorsComponent,
    SubscriptionComponent,
    SubjectComponent,
    SchedulerComponent,
    ObservableComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
