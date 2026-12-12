import { applySearchedItems, sameItemId, seedLineItem, upsertSelectedItem } from './sale-order-line-item';

describe('sale order line item label', () => {
	it('matches numeric and string item ids', () => {
		expect(sameItemId(12, '12')).toBeTrue();
		expect(sameItemId({ Id: 12 }, 12)).toBeTrue();
		expect(sameItemId({ Id: '12' }, { Id: 12 })).toBeTrue();
		expect(sameItemId(12, 13)).toBeFalse();
	});

	it('seeds a dropdown item from the imported line name', () => {
		const seed = seedLineItem({ IDItem: '44', ItemCode: 'SP01', ItemName: 'Sữa' });
		expect(seed).toEqual({ Id: 44, Code: 'SP01', Name: 'Sữa', UoMs: [] });
	});

	it('fills an empty selected name when search returns the item', () => {
		const selected = [{ Id: 44, Code: '', Name: '', UoMs: [] }];
		const lines: any[] = [{ IDItem: 44, ItemName: '', ItemCode: '' }];

		applySearchedItems(lines, selected, [{ Id: 44, Code: 'SP01', Name: 'Sữa', UoMs: [{ Id: 1, Name: 'Bịch' }] }]);

		expect(selected[0].Name).toBe('Sữa');
		expect(selected[0].Code).toBe('SP01');
		expect(lines[0].ItemName).toBe('Sữa');
		expect(lines[0]._itemData.UoMs.length).toBe(1);
		expect(upsertSelectedItem(selected, { Id: 44, Name: 'Sữa mới' })).toBe(selected[0]);
		expect(selected.length).toBe(1);
	});
});
