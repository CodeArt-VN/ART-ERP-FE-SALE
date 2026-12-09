import { SALE_QuotationService } from './sale-quotation.service';

describe('SALE_QuotationService', () => {
	it('submit uses Submit action', async () => {
		const svc = Object.create(SALE_QuotationService.prototype) as SALE_QuotationService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(1));
		await svc.submit({ Ids: [10] });
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'Submit/', { Ids: [10] });
	});

	it('extendValidUntil passes Id and ValidUntilDate', async () => {
		const svc = Object.create(SALE_QuotationService.prototype) as SALE_QuotationService;
		spyOn(svc, 'runAction').and.returnValue(Promise.resolve(true));
		const body = { Id: 5, ValidUntilDate: '2026-12-31T00:00:00.000Z' };
		await svc.extendValidUntil(body);
		expect(svc.runAction).toHaveBeenCalledWith('POST', 'ExtendValidUntil', body);
	});
});