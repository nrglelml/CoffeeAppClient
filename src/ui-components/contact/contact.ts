import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  message = { name: '', email: '', subject: '', message: '' };
  sent = false;

  // Şablondaki contact.php çalışmadığı için şimdilik sadece formu temizliyoruz.
  // Backend'de bir endpoint yazılınca burada servis çağrılabilir.
  send(form: NgForm) {
    if (form.invalid) return;
    console.log('İletişim mesajı', this.message);
    this.sent = true;
    form.resetForm();
  }
}
