import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthApiService } from '../../auth-api/auth-api.service';
import { UserSettingsService } from '@horizon/core';
import { Router } from '@angular/router';
import { ButtonComponent, PasswordComponent, InputComponent } from '@horizon/ng-components';

@Component({
  selector: 'lib-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ButtonComponent, PasswordComponent, InputComponent],
  templateUrl: './login.html',
})
export class Login {

  #authApiService = inject(AuthApiService);
  #userSettingsService = inject(UserSettingsService);
  #router = inject(Router);

  loginForm = new FormGroup({
    licensekey: new FormControl(''),
    username: new FormControl(''),
    password: new FormControl(''),
  });

  submit() {
    const { licensekey, username, password } = this.loginForm.getRawValue();
    this.#userSettingsService.setLicenseKey(licensekey as string);
    this.#authApiService.login(username, password).subscribe(
      {
        next: (response) => {
          this.#userSettingsService.initialize(response.Data);
          this.#router.navigate(['/']);
        }
      }
    );
  }

}
