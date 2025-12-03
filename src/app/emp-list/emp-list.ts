


import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { EmpListService } from '../services/emp-list-service';
import { Employee } from '../emp-model/empmodel';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
  selector: 'app-emp-list',
  //standalone: false,
  templateUrl: './emp-list.html',
  styleUrl: './emp-list.css',
})
export class EmpList implements OnInit{
  

  constructor(private empService:EmpListService){}

   employees: any[] = [];

 ngOnInit() {
     this.getEmployees();
  }

  private getEmployees()
  {
    this.empService.getEmployeeList().subscribe(data=>{

      //alert(data);
      console.log(data);
      this.employees=data;
      
      console.log(this.employees);
    });
  }
}
