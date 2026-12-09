import { Injectable } from '@angular/core';
import { CommonService } from 'src/app/services/core/common.service';

@Injectable({ providedIn: 'root' })
export class SALE_InventoryService {
	constructor(public commonService: CommonService) {}

	balance(query?: any) {
		return this.commonService.connect('GET', 'SALE/Inventory/Balance', query).toPromise();
	}
}