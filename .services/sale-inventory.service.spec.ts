import { SALE_InventoryService } from './sale-inventory.service';

describe('SALE_InventoryService', () => {
	it('balance connects to SALE/Inventory/Balance', async () => {
		const connect = jasmine.createSpy('connect').and.returnValue({ toPromise: () => Promise.resolve({ Items: [] }) });
		const svc = new SALE_InventoryService({ connect } as any);
		await svc.balance({ Skip: 0 });
		expect(connect).toHaveBeenCalledWith('GET', 'SALE/Inventory/Balance', { Skip: 0 });
	});
});