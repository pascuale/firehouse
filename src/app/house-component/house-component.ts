import { AsyncPipe, CommonModule, DecimalPipe } from '@angular/common';
import { Component, QueryList, ViewChildren } from '@angular/core';
import { Observable } from 'rxjs';

import { FormsModule } from '@angular/forms';
import { NgbHighlight, NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { houseService } from '../service/house-service';
import { House } from '../model/house';
import { NgbdSortableHeader, SortEvent } from '../directive/sortable-directive';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faHouse } from '@fortawesome/free-solid-svg-icons';
import { faHouseLock } from '@fortawesome/free-solid-svg-icons';
import { faTruckFast } from '@fortawesome/free-solid-svg-icons';

export enum HouseSearchType {
  All = 1,
  ForSale = 2,
  Quick = 3,
  Sold = 4,
}

@Component({
  selector: 'app-house-component',
  imports: [
    FormsModule,
    AsyncPipe,
    NgbHighlight,
    NgbdSortableHeader,
    NgbPaginationModule,
    CommonModule,
    FontAwesomeModule,
  ],
  templateUrl: './house-component.html',
  styleUrls: ['./house-component.scss'],
  providers: [houseService, DecimalPipe],
})
export class HouseComponent {
  private readonly papaUrl = 'https://pbcpao.gov/Property/Details?parcelId=';
  private readonly zillUrl = 'https://www.zillow.com/homedetails/';
  private readonly zillUrl2 = '-Way-Palm-Beach-Gardens-FL-33412/33168';
  private readonly zillUrl3 = '_zpid/';

  public faHouse = faHouse;
  public faHouseLock = faHouseLock;
  public faTruckFast = faTruckFast;
  public searchType: HouseSearchType = HouseSearchType.All;
  public readonly houseSearchType: typeof HouseSearchType = HouseSearchType;

  houses$: Observable<House[]>;
  total$: Observable<number>;

  @ViewChildren(NgbdSortableHeader)
  headers!: QueryList<NgbdSortableHeader>;

  constructor(public service: houseService) {
    this.houses$ = service.houses$;
    this.total$ = service.total$;
  }

  public openPapa(house: House): void {
    window.open(this.papaUrl + house.parcelNumber, '_blank');
  }

  public zill(house: House): void {
    const zillowUrl =
      this.zillUrl +
      house.streetNumber +
      '-' +
      house.streetName +
      this.zillUrl2 +
      house.zpid +
      this.zillUrl3;
    window.open(zillowUrl, '_blank');
  }

  onSort({ column, direction }: SortEvent) {
    // resetting other headers
    this.headers.forEach((header) => {
      if (header.sortable !== column) {
        header.direction = '';
      }
    });

    this.service.sortColumn = column;
    this.service.sortDirection = direction;
  }
}
