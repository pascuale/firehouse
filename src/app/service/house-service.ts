/* eslint-disable @typescript-eslint/adjacent-overload-signatures */
import { Injectable, PipeTransform } from '@angular/core';

import { BehaviorSubject, Observable, of, Subject } from 'rxjs';

import { House } from '../model/house';
import { DecimalPipe } from '@angular/common';
import { debounceTime, delay, switchMap, tap } from 'rxjs/operators';
import { SortColumn, SortDirection } from '../directive/sortable-directive';
import { Houses } from '../data/houses';
import { HouseSearchType } from '../house-component/house-component';

interface SearchResult {
  houses: House[];
  total: number;
}

interface State {
  page: number;
  pageSize: number;
  searchTerm: string;
  sortColumn: SortColumn;
  sortDirection: SortDirection;
  searchType: HouseSearchType;
}

const compare = (v1: string | number, v2: string | number) =>
  v1 < v2 ? -1 : v1 > v2 ? 1 : 0;

function sort(houses: House[], column: SortColumn, direction: string): House[] {
  if (direction === '' || column === '') {
    return houses;
  } else {
    return [...houses].sort((a, b) => {
      let res: number;
      if (column === 'salePrice' || column === 'originalSalePrice') {
        const aValue =
          a[column] === 'NULL' ? 0 : Number(a[column].replace(/[$,]/g, ''));
        const bValue =
          b[column] === 'NULL' ? 0 : Number(b[column].replace(/[$,]/g, ''));
        res = compare(aValue, bValue);
      } else {
        res = compare(a[column] ?? '', b[column] ?? '');
      }
      return direction === 'asc' ? res : -res;
    });
  }
}

function matches(
  house: House,
  term: string,
  pipe: PipeTransform,
  searchType: HouseSearchType,
) {
  const found =
    (searchType === HouseSearchType.All &&
      (house.streetNumber.toLowerCase().includes(term) ||
        house.streetName.toLowerCase().includes(term.toLowerCase()) ||
        house.lot.includes(term) ||
        house.ownerName.toLowerCase().includes(term.toLowerCase()))) ||
    (searchType === HouseSearchType.ForSale && house.isForSale === '1') ||
    (searchType === HouseSearchType.Sold && house.isSold === '1') ||
    (searchType === HouseSearchType.Quick && house.isQuickMoveIn === '1');
  return found;
}

@Injectable({ providedIn: 'root' })
export class houseService {
  private _loading$ = new BehaviorSubject<boolean>(true);
  private _search$ = new Subject<void>();
  private _houses$ = new BehaviorSubject<House[]>([]);
  private _total$ = new BehaviorSubject<number>(0);

  private _state: State = {
    page: 1,
    pageSize: 10,
    searchTerm: '',
    sortColumn: '',
    sortDirection: '',
    searchType: HouseSearchType.All,
  };

  constructor(private pipe: DecimalPipe) {
    this._search$
      .pipe(
        tap(() => this._loading$.next(true)),
        debounceTime(200),
        switchMap(() => this._search()),
        delay(200),
        tap(() => this._loading$.next(false)),
      )
      .subscribe((result) => {
        this._houses$.next(result.houses);
        this._total$.next(result.total);
      });

    this._search$.next();
  }

  get houses$() {
    return this._houses$.asObservable();
  }
  get total$() {
    return this._total$.asObservable();
  }
  get loading$() {
    return this._loading$.asObservable();
  }
  get page() {
    return this._state.page;
  }
  get pageSize() {
    return this._state.pageSize;
  }
  get searchTerm() {
    return this._state.searchTerm;
  }
  get searchType() {
    return this._state.searchType;
  }

  set page(page: number) {
    this._set({ page });
  }
  set pageSize(pageSize: number) {
    this._set({ pageSize });
  }
  set searchTerm(searchTerm: string) {
    this._set({ searchTerm });
  }

  set searchType(searchType: HouseSearchType) {
    this._set({ searchType });
  }

  set sortColumn(sortColumn: SortColumn) {
    this._set({ sortColumn });
  }
  set sortDirection(sortDirection: SortDirection) {
    this._set({ sortDirection });
  }

  public housesLength: number = 0;

  private _set(patch: Partial<State>) {
    Object.assign(this._state, patch);
    this._search$.next();
  }

  private _search(): Observable<SearchResult> {
    const houses = new Array<House>();
    Houses.forEach((x) => {
      this.setForSale(x, '9901', 'Regency', '1443', true);
      //this.setForSale(x, '9921', 'Regency', '3289', true);
      this.setForSale(x, '9940', 'Regency', '2091', true);
      this.setForSale(x, '9952', 'Regency', '2551', true);
      //      this.setForSale(x, '9973', 'Regency', '2237', true);
      // this.setForSale(x, '9998', 'Regency', '1488', true);
      this.setForSale(x, '10038', 'Regency', '2694', true);

      this.setForSale(x, '10120', 'Riverstone', '1331', true);
      this.setForSale(x, '10202', 'Riverstone', '3322', true);
      this.setForSale(x, '10206', 'Riverstone', '1930', true);

      this.setForSale(x, '9964', 'Seagrass', '2232', true);

      //this.setForSale(x, '9935', 'Timber Creek', '1919', true);
      this.setForSale(x, '9930', 'Timber Creek', '2965', true);
      this.setForSale(x, '9934', 'Timber Creek', '2966', true);
      // this.setForSale(x, '10145', 'TIMBER CREEK', '2559', true); // missing 101
      this.setForSale(x, '10161', 'TIMBER CREEK', '1770', true); // missing 101

      this.setForSale(x, '10031', 'Timber Creek', '3310', true);
      this.setForSale(x, '10064', 'TIMBER CREEK', '3134', true); // missing 101
      // this.setForSale(x, '10161', 'TIMBER CREEK', '1770', true); // missing 101
      this.setForSale(x, '10136', 'TIMBER CREEK', '3144', true); // missing 101
      this.setForSale(x, '10254', 'TIMBER CREEK', '2084', true); // missing 101

      // quick

      // this.setForSale(x, '12115', 'ARBORDALE', '2667', false, true); // 455
      this.setForSale(x, '12166', 'ARBORDALE', '3313', false, true); // 455
      //this.setForSale(x, '12200', 'ARBORDALE', '3387', false, true); // 455

      this.setForSale(x, '9855', 'Regency', '3510', false, true); // 48
      this.setForSale(x, '9858', 'Regency', '1442', false, true); // 48
      this.setForSale(x, '9859', 'Regency', '3112', false, true); // 48
      this.setForSale(x, '9871', 'Regency', '1596', false, true);
      this.setForSale(x, '9863', 'Regency', '1732', false, true);
      this.setForSale(x, '9867', 'Regency', '3505', false, true);
      this.setForSale(x, '10138', 'Regency', '3396', false, true); // 48
      this.setForSale(x, '10145', 'Regency', '2262', false, true); // 48

      // this.setForSale(x, '10112', 'TIMBER CREEK', '3141', false, true); // 446
      // this.setForSale(x, '10116', 'TIMBER CREEK', '2384', false, true); // 446
      this.setForSale(x, '10119', 'TIMBER CREEK', '2971', false, true); // 446
      //this.setForSale(x, '10158', 'TIMBER CREEK', '2689', false, true); // missing 101
      //this.setForSale(x, '10170', 'TIMBER CREEK', '2244', false, true); // missing 101
      // this.setForSale(x, '10178', 'TIMBER CREEK', '2390', false, true); // missing 101
      this.setForSale(x, '10185', 'TIMBER CREEK', '2698', false, true); // missing 101
      //this.setForSale(x, '10186', 'TIMBER CREEK', '2686', false, true); // missing 101
      this.setForSale(x, '10222', 'TIMBER CREEK', '3380', false, true); // missing 101
      // this.setForSale(x, '10226', 'TIMBER CREEK', '3379', false, true); // missing 101
      this.setForSale(x, '10265', 'TIMBER CREEK', '3130', false, true); // missing 101

      // sold
      this.setForSale(x, '12161', 'ARBORDALE', '1888', false, false, true);
      this.setForSale(x, '12188', 'Arbordale', '3309', false, false, true);
      this.setForSale(x, '12173', 'ARBORDALE', '1740', false, false, true); // 455
      this.setForSale(x, '12199', 'ARBORDALE', '2367', false, false, true); // 455
      this.setForSale(x, '12215', 'ARBORDALE', '2206', false, false, true); // 455
      this.setForSale(x, '12220', 'ARBORDALE', '1463', false, false, true); // 455

      this.setForSale(x, '10010', 'DRIFTWOOD', '2546', false, false, true);
      this.setForSale(x, '10009', 'DRIFTWOOD', '2663', false, false, true);
      this.setForSale(x, '10025', 'Driftwood', '1281', false, false, true);
      this.setForSale(x, '10005', 'DRIFTWOOD', '3330', false, false, true); // 164
      this.setForSale(x, '10033', 'DRIFTWOOD', '1599', false, false, true);
      this.setForSale(x, '10075', 'DRIFTWOOD', '1886', false, false, true);
      this.setForSale(x, '10097', 'DRIFTWOOD', '3280', false, false, true);
      this.setForSale(x, '10109', 'DRIFTWOOD', '2211', false, false, true);
      this.setForSale(x, '10118', 'Driftwood', '1467', false, false, true);
      this.setForSale(x, '10151', 'DRIFTWOOD', '2535', false, false, true);

      this.setForSale(x, '12424', 'Hammock', '1614', false, false, true);

      this.setForSale(x, '9941', 'Regency', '1450', false, false, true);
      this.setForSale(x, '9854', 'Regency', '3128', false, false, true); // 48
      this.setForSale(x, '9862', 'Regency', '2829', false, false, true); // 48
      this.setForSale(x, '10050', 'Regency', '1772', false, false, true);
      this.setForSale(x, '10061', 'Regency', '3153', false, false, true);
      this.setForSale(x, '10088', 'Regency', '2566', false, false, true);
      this.setForSale(x, '10099', 'REGENCY', '2871', false, false, true);
      this.setForSale(x, '10033', 'Regency', '2099', false, false, true);

      this.setForSale(x, '10146', 'Riverstone', '1486', false, false, true);
      this.setForSale(x, '10229', 'Riverstone', '2874', false, false, true);

      this.setForSale(x, '10005', 'Seagrass', '3330', false, false, true);
      this.setForSale(x, '10035', 'Seagrass', '1736', false, false, true);
      this.setForSale(x, '10036', 'Seagrass', '2382', false, false, true);
      this.setForSale(x, '9967', 'Seagrass', '2208', false, false, true);
      this.setForSale(x, '9971', 'Seagrass', '2375', false, false, true);

      this.setForSale(x, '9976', 'Seagrass', '2235', false, false, true);
      this.setForSale(x, '9991', 'Seagrass', '1887', false, false, true);

      this.setForSale(x, '9985', 'Timber Creek', '3384', false, false, true);
      this.setForSale(x, '9998', 'Timber Creek', '1897', false, false, true);
      this.setForSale(x, '10016', 'Timber Creek', '1748', false, false, true);
      this.setForSale(x, '10044', 'Timber Creek', '2225', false, false, true);
      this.setForSale(x, '10074', 'Timber Creek', '1903', false, false, true);
      this.setForSale(x, '10103', 'TIMBER CREEK', '1475', false, false, true);
      this.setForSale(x, '10120', 'TIMBER CREEK', '3382', false, false, true); // missing 101
      this.setForSale(x, '10238', 'TIMBER CREEK', '1620', false, false, true); // missing 101
      this.setForSale(x, '10215', 'TIMBER CREEK', '1744', false, false, true); // missing 101

      houses.push(x);
    });

    const { sortColumn, sortDirection, pageSize, page, searchTerm } =
      this._state;

    // 1. sort
    let houseList = sort(houses, sortColumn, sortDirection);

    // 2. filter searchTerm
    houseList = houseList.filter((house) =>
      matches(house, searchTerm, this.pipe, this.searchType),
    );
    const total = houseList.length;
    this.housesLength = total;

    // 3. paginate
    houseList = houseList.slice(
      (page - 1) * pageSize,
      (page - 1) * pageSize + pageSize,
    );

    return of({ houses: houseList, total });
  }

  private setForSale(
    x: House,
    streetNumber: string,
    streetName: string,
    zpid: string,
    isForSale: boolean,
    isQuickMoveIn: boolean = false,
    isSold: boolean = false,
  ) {
    const found =
      x.streetNumber === streetNumber &&
      x.streetName.toLowerCase() === streetName.toLowerCase();
    if (found) {
      x.zpid = zpid;
      x.isForSale = isForSale ? '1' : '0';
      x.isQuickMoveIn = isQuickMoveIn ? '1' : '0';
      x.isSold = isSold ? '1' : '0';
    }
  }
}
