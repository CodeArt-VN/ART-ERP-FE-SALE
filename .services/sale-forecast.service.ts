import { Injectable } from '@angular/core';
import { SALE_ForecastProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SALE_ForecastService extends SALE_ForecastProvider {
	postListDetail(obj: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/PostListDetail', obj).toPromise();
	}

	putListDetail(obj: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/PutListDetail', obj).toPromise();
	}

	createBOMRecommendation(id: number | string, subQuery: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/CreateBOMRecommendation/' + id, subQuery).toPromise();
	}

	createMRPScenario(id: number | string, subQuery: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/CreateMRPScenario/' + id, subQuery).toPromise();
	}

	importExcel(id: number | string, formData: FormData) {
		return this.commonService.connect('UPLOAD', 'SALE/Forecast/ImportExcel/' + id, formData).toPromise();
	}

	itemSearch(query: any) {
		return this.commonService.connect('GET', 'SALE/Forecast/ItemSearch/', query);
	}

	generatorForecastItem(id: number | string, data0: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/GeneratorForecastItem/' + id + '/' + data0, null).toPromise();
	}

	generatorForecastPeriod(id: number | string) {
		return this.commonService.connect('POST', 'SALE/Forecast/GeneratorForecastPeriod/' + id, null).toPromise();
	}

	updateQuantity(id: number | string, body: any) {
		return this.commonService.connect('POST', 'SALE/Forecast/UpdateQuantity/' + id, body).toPromise();
	}

	menuSearch(query: any) {
		return this.commonService.connect('GET', 'SALE/Forecast/MenuSearch/', query).toPromise();
	}

	menuItemSearch(query: any) {
		return this.commonService.connect('GET', 'SALE/Forecast/MenuItemSearch/', query);
	}
}
