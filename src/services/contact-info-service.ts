import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { ContactInfo, CreateContactInfo } from '../models/contact-info';

@Injectable({ providedIn: 'root' })
export class ContactInfoService {


baseUrl = 'https://localhost:7000/api/contactinfos/';

private http = inject(HttpClient);


getAll(){
 return this.http.get<ContactInfo[]>(this.baseUrl)
}

create(model:CreateContactInfo ){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<ContactInfo>(this.baseUrl + id)
}

update(model:ContactInfo){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
