import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  AlertController,
  IonicModule,
  LoadingController,
} from '@ionic/angular';
import { AuthService } from '../auth.service';
import { LoginPage } from './login.page';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;
  let authService: jasmine.SpyObj<AuthService>;
  let alertController: jasmine.SpyObj<AlertController>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    authService = jasmine.createSpyObj('AuthService', ['login', 'register']);
    alertController = jasmine.createSpyObj('AlertController', ['create']);
    alertController.create.and.resolveTo({
      present: () => Promise.resolve(),
    } as HTMLIonAlertElement);
    router = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const loadingController = jasmine.createSpyObj('LoadingController', [
      'create',
    ]);
    loadingController.create.and.resolveTo({
      present: () => Promise.resolve(),
      dismiss: () => Promise.resolve(true),
    });

    await TestBed.configureTestingModule({
      declarations: [LoginPage],
      imports: [ReactiveFormsModule, IonicModule.forRoot()],
      providers: [
        { provide: AuthService, useValue: authService },
        { provide: AlertController, useValue: alertController },
        { provide: LoadingController, useValue: loadingController },
        { provide: Router, useValue: router },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /home after a successful login', async () => {
    authService.login.and.resolveTo({} as any);
    await component.login();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/home', {
      replaceUrl: true,
    });
  });

  it('should show a login-specific alert when login fails', async () => {
    authService.login.and.resolveTo(null);
    await component.login();
    expect(router.navigateByUrl).not.toHaveBeenCalled();
    expect(alertController.create).toHaveBeenCalledWith(
      jasmine.objectContaining({ header: 'Falha no login' })
    );
  });

  it('should keep the registration alert when sign-up fails', async () => {
    authService.register.and.resolveTo(null);
    await component.register();
    expect(alertController.create).toHaveBeenCalledWith(
      jasmine.objectContaining({ header: 'Falha no registro' })
    );
  });
});
