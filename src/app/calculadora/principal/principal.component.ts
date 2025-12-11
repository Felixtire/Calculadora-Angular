import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-principal',
  templateUrl: './principal.component.html',
  styleUrls: ['./principal.component.css']
})
export class PrincipalComponent implements OnInit {

  display = '';

  teclas  = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    [ '0', '=', '+', 'C']
  ];


  constructor() { }

  ngOnInit(): void {
  }
  clicar( tecla: string){
    if (tecla === null){
      return;
    }
    if (tecla === 'C') {
      this.display = '';
      return;
    }

    if (tecla === '=') {
      try {
        // tslint:disable-next-line:no-eval
        this.display = eval(this.display);
      }catch {
        this.display = 'error';
      }
      return;
    }
    this.display += tecla;

  }

}
