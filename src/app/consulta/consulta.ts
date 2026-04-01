import { Component } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatAnchor } from '@angular/material/button';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-consulta',
  imports: [
    MatTableModule,
    FormsModule,
    MatIconModule,
    MatIconModule,
    MatCardModule,
    MatInputModule,
    MatAnchor,
    MatButtonModule,
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.css',
})
export class Consulta {}
