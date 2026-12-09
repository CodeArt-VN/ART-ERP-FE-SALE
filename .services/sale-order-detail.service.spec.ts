import { SALE_OrderDetailService } from './sale-order-detail.service';

describe('SALE_OrderDetailService', () => {
	let commonService: { connect: jasmine.Spy; checkError: jasmine.Spy };

	beforeEach(() => {
		commonService = {
			connect: jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve([{ Id: 1 }]) }),
			checkError: jasmine.createSpy('checkError'),
		};
	});

	it('readListForOrder calls SALE/OrderDetail/List', async () => {
		const svc = Object.create(SALE_OrderDetailService.prototype) as SALE_OrderDetailService;
		(svc as any).commonService = commonService;

		const res: any = await svc.readListForOrder({ IDOrder: 5 });

		expect(commonService.connect).toHaveBeenCalledWith('GET', 'SALE/OrderDetail/List', { IDOrder: 5 });
		expect(res.count).toBe(1);
	});
});