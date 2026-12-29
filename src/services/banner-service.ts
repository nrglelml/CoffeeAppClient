import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { Banner, CreateBanner } from '../models/banner';

@Injectable({ providedIn: 'root' })
export class BannerService {


  baseUrl = "https://localhost:7000/api/banners/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<Banner[]>(this.baseUrl)
}

create(model:CreateBanner){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<Banner>(this.baseUrl + id)
}

update(model:Banner){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
