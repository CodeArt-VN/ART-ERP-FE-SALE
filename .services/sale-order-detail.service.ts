import { Injectable } from '@angular/core';
import { SALE_OrderDetailProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SALE_OrderDetailService extends SALE_OrderDetailProvider {
	readListForOrder(query: any = null) {
		const that = this;
		return new Promise(function (resolve, reject) {
			that.commonService
				.connect('GET', 'SALE/OrderDetail/List', query)
				.toPromise()
				.then((data: any) => {
					resolve({ count: data.length, data: data });
				})
				.catch((err) => {
					that.commonService.checkError(err);
					reject(err);
				});
		});
	}
}