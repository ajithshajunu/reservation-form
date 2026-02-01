import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HOMEC } from './components/homec/homec';
import { CARDC } from './components/cardc/cardc';
import { TABLEC } from './components/tablec/tablec';
import { EDITC } from './components/editc/editc';

export const routes: Routes = [
  {path:'',component:HOMEC},
  {path:'cardc',component:CARDC},
  {path:'tablec',component:TABLEC},
  { path: 'edit/:id', component: EDITC }


];
