import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { CreateOffer, Offer } from '../models/offer';

@Injectable({ providedIn: 'root' })
export class OfferService {


  baseUrl = "https://localhost:7000/api/offers/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<Offer[]>(this.baseUrl)
}

create(model:CreateOffer){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<Offer>(this.baseUrl + id)
}

update(model:Offer){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
