import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { About, CreateAbout } from '../models/about';

@Injectable({ providedIn: 'root' })
export class AboutService {


  baseUrl = "https://localhost:7000/api/abouts/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<About[]>(this.baseUrl)
}

create(model:CreateAbout){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<About>(this.baseUrl + id)
}

update(model:About){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
