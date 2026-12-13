import { Component, Input, OnInit } from '@angular/core';
import { Iprod } from 'src/app/model/prodInteface';

@Component({
  selector: 'app-prod-card',
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.scss']
})
export class ProdCardComponent implements OnInit {
 @Input() productData !: Iprod[]
  
  constructor() { }

  ngOnInit(): void {
  }

}
