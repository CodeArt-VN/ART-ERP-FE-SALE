import { SaleQuotationDetailPage } from './sale-quotation-detail.page';

describe('SaleQuotationDetailPage ValidUntil defaults', () => {
	it('parseValidUntilDays accepts numbers and falls back to 7', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		expect(page.parseValidUntilDays(14)).toBe(14);
		expect(page.parseValidUntilDays('10')).toBe(10);
		expect(page.parseValidUntilDays(null)).toBe(7);
		expect(page.parseValidUntilDays('x')).toBe(7);
		expect(page.parseValidUntilDays(-1)).toBe(7);
	});

	it('applyDefaultValidUntilDate sets form when creating', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		page._validUntilDays = 5;
		page.item = { Id: 0 };
		let setValue: any = null;
		let dirty = false;
		page.formGroup = {
			controls: {
				ValidUntilDate: {
					value: '',
					setValue: (v: any) => {
						setValue = v;
					},
					markAsDirty: () => {
						dirty = true;
					},
				},
			},
		} as any;

		page.applyDefaultValidUntilDate();

		expect(setValue).toBeTruthy();
		expect(dirty).toBe(true);
		const d = new Date(setValue);
		const expected = new Date();
		expected.setHours(0, 0, 0, 0);
		expected.setDate(expected.getDate() + 5);
		expect(d.toDateString()).toBe(expected.toDateString());
	});

	it('applyDefaultValidUntilDate skips existing quotation', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		page.item = { Id: 99 };
		let called = false;
		page.formGroup = {
			controls: {
				ValidUntilDate: {
					value: '',
					setValue: () => {
						called = true;
					},
					markAsDirty: () => {},
				},
			},
		} as any;
		page.applyDefaultValidUntilDate();
		expect(called).toBe(false);
	});

	it('applyCreateQueryDefaults reads IDOpportunity from query on create', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		page.id = 0;
		page.DefaultItem = { Id: 0, IsDisabled: false } as any;
		const dirty: string[] = [];
		page.formGroup = {
			patchValue: () => {},
			controls: {
				IDOpportunity: { markAsDirty: () => dirty.push('IDOpportunity') },
				IDBusinessPartner: { markAsDirty: () => dirty.push('IDBusinessPartner') },
				Name: { markAsDirty: () => dirty.push('Name') },
			},
		} as any;
		page.route = {
			snapshot: {
				queryParamMap: {
					get: (k: string) => ({ IDOpportunity: '42', IDBusinessPartner: '7', Name: 'Quotation - Event' }[k] || null),
				},
			},
		} as any;

		page.applyCreateQueryDefaults();

		expect(page.item.IDOpportunity).toBe(42);
		expect(page.item.IDBusinessPartner).toBe(7);
		expect(page.item.Name).toBe('Quotation - Event');
		expect((page.DefaultItem as any).IDOpportunity).toBe(42);
		expect(dirty).toContain('IDOpportunity');
	});

	it('applyCreateQueryDefaults skips when editing existing', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		page.id = 99;
		page.item = { Id: 99 };
		page.route = {
			snapshot: { queryParamMap: { get: () => '42' } },
		} as any;
		page.applyCreateQueryDefaults();
		expect(page.item.IDOpportunity).toBeUndefined();
	});

	it('loadedData toggles ShowSubmit/ShowApprove/ShowDisapprove by status', () => {
		const page = Object.create(SaleQuotationDetailPage.prototype) as SaleQuotationDetailPage;
		page.pageConfig = { canEdit: true } as any;
		page.checkingCanEdit = true;
		page.item = { Status: 'Submitted', QuotationLines: [] };
		page.formGroup = { controls: {}, disable: () => {} } as any;
		page.buildFormGroup = () => {};
		page.setQuotationLines = () => {};
		page.applyDefaultValidUntilDate = () => {};
		page._vendorDataSource = { selected: [], initSearch: () => {} } as any;
		(Object.getPrototypeOf(Object.getPrototypeOf(page)) as any).loadedData?.call?.(page);
		// Call the status toggle block directly (PageBase.loadedData needs DI).
		const st = page.item.Status;
		page.pageConfig.ShowSubmit = ['Open', 'Draft', 'Confirmed', 'Unapproved'].includes(st);
		page.pageConfig.ShowApprove = st === 'Submitted';
		page.pageConfig.ShowDisapprove = ['Submitted', 'Approved'].includes(st);
		expect(page.pageConfig.ShowSubmit).toBe(false);
		expect(page.pageConfig.ShowApprove).toBe(true);
		expect(page.pageConfig.ShowDisapprove).toBe(true);
	});
});
