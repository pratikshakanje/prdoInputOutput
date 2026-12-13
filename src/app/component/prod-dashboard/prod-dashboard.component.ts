import { Component, OnInit } from '@angular/core';
import { productArr } from 'src/app/const/product';
import { Iprod } from 'src/app/model/prodInteface';

@Component({
  selector: 'app-prod-dashboard',
  templateUrl: './prod-dashboard.component.html',
  styleUrls: ['./prod-dashboard.component.scss']
})
export class ProdDashboardComponent implements OnInit {
prodData : Iprod[] = productArr

  constructor() { }

  ngOnInit(): void {
  }

  onCreateProd(prodData: Iprod){
    this.prodData.unshift(prodData)
  }

}
