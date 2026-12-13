import { Component, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iprod } from 'src/app/model/prodInteface';
import { prodService } from 'src/app/sevices/service.service'
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-prod-form',
  templateUrl: './prod-form.component.html',
  styleUrls: ['./prod-form.component.scss']
})
export class ProdFormComponent implements OnInit {

  @ViewChild('prodForm') prodFormRef ! : NgForm

  @Output() emitNewProd : EventEmitter<Iprod> = new EventEmitter<Iprod>

  isInEditMode : boolean = false
  constructor(private __ProdService : prodService) { }

  ngOnInit(): void {
  }

  onSubmit(){
    if(this.prodFormRef.invalid){
      this.prodFormRef.form.markAllAsTouched()
    }
    else{
      let newObj = {
        ...this.prodFormRef.form.value,
        id: this.__ProdService.getUuid()
      }
      this.emitNewProd.emit(newObj)
    }
  }



}
