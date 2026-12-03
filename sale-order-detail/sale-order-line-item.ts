export function itemIdOf(value: any): any {
	if (value && typeof value === 'object') return value.Id;
	return value;
}

/** ng-select bindValue compares with ===. Imported lines can come back as string ids. */
export function sameItemId(a: any, b: any): boolean {
	const left = itemIdOf(a);
	const right = itemIdOf(b);
	return left == right && left !== '' && left != null;
}

export function seedLineItem(line: any): any | null {
	if (!line || line.IDItem == null || line.IDItem === '') return null;
	const id = Number(line.IDItem);
	return {
		Id: Number.isFinite(id) ? id : line.IDItem,
		Code: line.ItemCode || '',
		Name: line.ItemName || '',
		UoMs: line._itemData?.UoMs || [],
	};
}

export function upsertSelectedItem(selected: any[], item: any): any {
	if (!item) return null;
	const found = selected.find((d) => d.Id == item.Id);
	if (!found) {
		selected.push(item);
		return item;
	}
	if (item.Name) found.Name = item.Name;
	if (item.Code) found.Code = item.Code;
	if (item.UoMs?.length) found.UoMs = item.UoMs;
	if (item.SalesUoM) found.SalesUoM = item.SalesUoM;
	if (item.SalesTaxInPercent != null) found.SalesTaxInPercent = item.SalesTaxInPercent;
	return found;
}

export function applySearchedItems(lines: any[], selected: any[], items: any[]) {
	(items || []).forEach((item) => {
		const kept = upsertSelectedItem(selected, item);
		(lines || [])
			.filter((line) => line.IDItem == item.Id)
			.forEach((line) => {
				line._itemData = kept;
				if (kept?.Name) line.ItemName = kept.Name;
				if (kept?.Code) line.ItemCode = kept.Code;
			});
	});
}
