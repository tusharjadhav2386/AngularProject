
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpList } from '../emp-list/emp-list';
import { BrowserModule } from '@angular/platform-browser';
import { App } from '../app';



@NgModule({
  declarations: [
    EmpList
  ],
  imports: [
    CommonModule
  ],
   exports: [EmpList]
})
export class EmpmoduleModule { }
