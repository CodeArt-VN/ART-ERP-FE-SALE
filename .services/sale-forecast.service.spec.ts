import { SALE_ForecastService } from './sale-forecast.service';

describe('SALE_ForecastService', () => {
	it('postListDetail calls SALE/Forecast/PostListDetail', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve([]) });
		const svc = Object.create(SALE_ForecastService.prototype) as SALE_ForecastService;
		(svc as any).commonService = { connect };
		const obj = { id: 1, items: [] };
		await svc.postListDetail(obj);
		expect(connect).toHaveBeenCalledWith('POST', 'SALE/Forecast/PostListDetail', obj);
	});

	it('menuSearch calls SALE/Forecast/MenuSearch/', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve([]) });
		const svc = Object.create(SALE_ForecastService.prototype) as SALE_ForecastService;
		(svc as any).commonService = { connect };
		const query = { IgnoredBranch: true, SelectedBranch: 1 };
		await svc.menuSearch(query);
		expect(connect).toHaveBeenCalledWith('GET', 'SALE/Forecast/MenuSearch/', query);
	});
});