import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { CreateSocialMedia, SocialMedia } from '../models/social-media';

@Injectable({ providedIn: 'root' })
export class SocialMediaService {


  baseUrl = "https://localhost:7000/api/socialmedias/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<SocialMedia[]>(this.baseUrl)
}

create(model:CreateSocialMedia){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<SocialMedia>(this.baseUrl + id)
}

update(model:SocialMedia){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
