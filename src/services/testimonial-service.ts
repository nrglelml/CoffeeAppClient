import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { CreateTestimonial, Testimonial } from '../models/testimonial';


@Injectable({ providedIn: 'root' })
export class TestimonialService {


  baseUrl = "https://localhost:7000/api/testimonials/"

private http = inject(HttpClient);


getAll(){
 return this.http.get<Testimonial[]>(this.baseUrl)
}

create(model:CreateTestimonial){
  return this.http.post(this.baseUrl,model)
}

getById(id:number){
  return this.http.get<Testimonial>(this.baseUrl + id)
}

update(model:Testimonial){
  return this.http.put(this.baseUrl,model)
}

delete(id:number){
  return this.http.delete(this.baseUrl+id)
}

}
