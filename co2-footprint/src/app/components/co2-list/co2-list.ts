import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

export interface EmissionData {
  country: string;
  company: string;
  sector: string;
  emissions: number;
}

const ELEMENT_DATA: EmissionData[] = [
  { country: 'Germany', company: 'EnerGen AG', sector: 'Energy Production', emissions: 82.5 },
  { country: 'Germany', company: 'AutoMotion GmbH', sector: 'Automotive', emissions: 34.2 },
  { country: 'Germany', company: 'ChemPro Industries', sector: 'Chemicals', emissions: 22.8 },
  { country: 'France', company: 'ÉnergieBleue S.A.', sector: 'Energy Production', emissions: 76.1 },
  { country: 'France', company: 'AutoLux SAS', sector: 'Automotive', emissions: 29.7 },
  { country: 'France', company: 'AgriNature SA', sector: 'Agriculture', emissions: 14.3 },
  { country: 'USA', company: 'PowerGrid Corp.', sector: 'Energy Production', emissions: 210.4 },
  { country: 'USA', company: 'TransMobil Inc.', sector: 'Transport & Logistics', emissions: 98.7 },
  { country: 'USA', company: 'SteelWorks Ltd.', sector: 'Heavy Industry', emissions: 65.9 },
  { country: 'China', company: 'SinoPower Group', sector: 'Energy Production', emissions: 420.5 },
  { country: 'China', company: 'Dragon Motors Co.', sector: 'Automotive', emissions: 132.6 },
  { country: 'China', company: 'EastChem Holdings', sector: 'Chemicals', emissions: 95.3 },
  { country: 'India', company: 'BharatEnergy Ltd.', sector: 'Energy Production', emissions: 260.8 },
  { country: 'India', company: 'InduSteel Pvt.', sector: 'Heavy Industry', emissions: 78.1 },
  { country: 'India', company: 'AgriGrow Co.', sector: 'Agriculture', emissions: 44.5 },
  { country: 'Brazil', company: 'VerdeEnergia SA', sector: 'Energy Production', emissions: 95.6 },
  { country: 'Brazil', company: 'AgroMundo Ltda.', sector: 'Agriculture', emissions: 37.4 },
  { country: 'Brazil', company: 'RioTransportes SA', sector: 'Transport', emissions: 25.9 },
];

@Component({
  selector: 'app-co2-list',
  imports: [MatTableModule, MatSortModule, MatFormFieldModule, MatInputModule],
  templateUrl: './co2-list.html',
  styleUrl: './co2-list.scss',
})
export class Co2List implements AfterViewInit {
  displayedColumns: string[] = ['country', 'company', 'sector', 'emissions'];
  dataSource = new MatTableDataSource<EmissionData>(ELEMENT_DATA);

  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
