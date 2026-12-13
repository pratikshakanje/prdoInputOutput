import { Injectable, OnInit } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {

  getUuid() : string {
    return crypto.randomUUID()
  }

  constructor() { }
}
