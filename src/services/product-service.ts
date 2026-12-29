import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { CreateProduct, Product, UpdateProduct } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {


  baseUrl = "https://localhost:7000/api/products/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<Product[]>(this.baseUrl)
}

create(model:CreateProduct){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<Product>(this.baseUrl + id)
}

update(model:UpdateProduct){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
