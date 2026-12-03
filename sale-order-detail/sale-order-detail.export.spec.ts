import { SaleOrderDetailPage } from './sale-order-detail.page';

describe('SaleOrderDetailPage export', () => {
	function page() {
		const component = Object.create(SaleOrderDetailPage.prototype) as SaleOrderDetailPage;
		component.submitAttempt = false;
		component.downloadURLContent = jasmine.createSpy('downloadURLContent');
		component.env = {
			showLoading: (_message: string, work: Promise<unknown>) => work,
		} as any;
		return component;
	}

	it('exports the current order lines and downloads the file', async () => {
		const component = page();
		const exportSpy = jasmine.createSpy('export').and.resolveTo('/Uploads/SALE_OrderDetail.xlsx');
		component.orderDetailProvider = { export: exportSpy } as any;
		component.formGroup = { get: () => ({ value: 88 }) } as any;

		await component.export();

		expect(exportSpy).toHaveBeenCalledOnceWith({ IDOrder: 88 });
		expect(component.downloadURLContent).toHaveBeenCalledOnceWith('/Uploads/SALE_OrderDetail.xlsx');
		expect(component.submitAttempt).toBeFalse();
	});

	it('does not export when the order has no id', async () => {
		const component = page();
		const exportSpy = jasmine.createSpy('export');
		component.orderDetailProvider = { export: exportSpy } as any;
		component.formGroup = { get: () => ({ value: null }) } as any;

		await component.export();

		expect(exportSpy).not.toHaveBeenCalled();
		expect(component.submitAttempt).toBeFalse();
	});

	it('clears the busy flag when export fails', async () => {
		const component = page();
		component.orderDetailProvider = { export: jasmine.createSpy('export').and.rejectWith(new Error('fail')) } as any;
		component.formGroup = { get: () => ({ value: 88 }) } as any;

		await component.export();

		expect(component.downloadURLContent).not.toHaveBeenCalled();
		expect(component.submitAttempt).toBeFalse();
	});
});
