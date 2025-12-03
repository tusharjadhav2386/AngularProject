import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EmpList } from './emp-list/emp-list';

export const routes: Routes = [

    {path :"emplist" ,component:EmpList },
     { path: '', redirectTo: 'emplist', pathMatch: 'full' }
];

