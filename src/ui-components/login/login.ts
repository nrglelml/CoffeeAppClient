import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { UserLogin } from '../../models/user-login';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';



@Component({
  imports: [FormsModule,RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {

private authService = inject(AuthService);
private router = inject(Router);

 userLogin: UserLogin = { userName: '', password: '' };
  errorMessage = signal('');

login(){
   this.errorMessage.set('');

this.authService.login(this.userLogin).subscribe({
  next: ()=>{
 if (!this.authService.isAdmin()) {
          this.authService.logout();
          this.errorMessage.set('Bu hesabın admin yetkisi yok.');
          return;
        }
        this.router.navigate(['/admin/categories']);
  },

  error: (err:HttpErrorResponse)=>{
     this.errorMessage.set(
          err.status === 401
            ? 'Kullanıcı adı veya şifre hatalı.'
            : 'Giriş yapılamadı, lütfen tekrar deneyin.',
     );
  },
});
}


}
