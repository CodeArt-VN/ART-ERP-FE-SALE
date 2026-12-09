import { SALE_OrderService } from './sale-order.service';

describe('SALE_OrderService', () => {
	let commonService: { connect: jasmine.Spy; save: jasmine.Spy; checkError: jasmine.Spy; env: any };

	beforeEach(() => {
		commonService = {
			connect: jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve([{ Id: 1 }]) }),
			save: jasmine.createSpy('save').and.returnValue(Promise.resolve({ Id: 1 })),
			checkError: jasmine.createSpy('checkError'),
			env: { setStorage: jasmine.createSpy('setStorage') },
		};
	});

	it('readServer uses DebtList when useDebtList was set', async () => {
		const svc = Object.create(SALE_OrderService.prototype) as SALE_OrderService;
		(svc as any).commonService = commonService;
		(svc as any).allowCache = false;
		svc.useDebtList();

		const res: any = await svc.readServer({ Take: 10 });

		expect(commonService.connect).toHaveBeenCalledWith('GET', 'SALE/Order/DebtList', { Take: 10 });
		expect(res.count).toBe(1);
	});

	it('save uses SALE/Order Add/Update apiPath', () => {
		const svc = Object.create(SALE_OrderService.prototype) as SALE_OrderService;
		(svc as any).commonService = commonService;
		svc.save({ Id: 0 });
		const apiPath = commonService.save.calls.mostRecent().args[1];
		expect(apiPath.postItem.url()).toBe('SALE/Order/Add');
		expect(apiPath.putItem.url(5)).toBe('SALE/Order/Update/5');
	});

	it('mergeOrders calls MergeOrders action', async () => {
		const svc = Object.create(SALE_OrderService.prototype) as SALE_OrderService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve({ Id: 9 }));
		await svc.mergeOrders({ Ids: [1, 2] });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'MergeOrders/', { Ids: [1, 2] });
	});

	it('shippingList calls ShippingList action', async () => {
		const svc = Object.create(SALE_OrderService.prototype) as SALE_OrderService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve([]));
		await svc.shippingList({ Status: 'Approved' });
		expect(svc.runAction).toHaveBeenCalledWith('GET', 'ShippingList', { Status: 'Approved' });
	});

	it('importMasanFile uses ImportFile upload apiPath', () => {
		const importSpy = jasmine.createSpy('import').and.returnValue(Promise.resolve(true));
		const svc = Object.create(SALE_OrderService.prototype) as SALE_OrderService;
		(svc as any).commonService = { ...commonService, import: importSpy };
		const file = new File([''], 'test.xlsx');
		svc.importMasanFile(file, 'KF1652T01');
		const apiPath = importSpy.calls.mostRecent().args[0];
		expect(apiPath.postImport.method).toBe('UPLOAD');
		expect(apiPath.postImport.url()).toBe('SALE/Order/ImportFile?Kho=KF1652T01');
	});
});