import { Injectable } from '@angular/core';
import { SALE_OrderProvider } from 'src/app/services/static/services.service';

const saleOrderSaveApiPath = () => ({
	postItem: { method: 'POST', url: () => 'SALE/Order/Add' },
	putItem: { method: 'PUT', url: (id: number) => 'SALE/Order/Update/' + id },
});

type SaleOrderListMode = 'default' | 'debt' | 'salemanDebt' | 'mobile';

@Injectable({ providedIn: 'root' })
export class SALE_OrderService extends SALE_OrderProvider {
	private listMode: SaleOrderListMode = 'default';

	useDebtList() {
		this.listMode = 'debt';
	}

	useSalemanDebtList() {
		this.listMode = 'salemanDebt';
	}

	useMobileList() {
		this.listMode = 'mobile';
	}

	resetListMode() {
		this.listMode = 'default';
	}

	private listPathForMode(): string | null {
		switch (this.listMode) {
			case 'debt':
				return 'SALE/Order/DebtList';
			case 'salemanDebt':
				return 'SALE/Order/SalemanDebtList';
			case 'mobile':
				return 'SALE/Order/MobileList';
			default:
				return null;
		}
	}

	readDebtList(query: any = null, forceReload = false) {
		this.useDebtList();
		return this.read(query, forceReload);
	}

	readSalemanDebtList(query: any = null, forceReload = false) {
		this.useSalemanDebtList();
		return this.read(query, forceReload);
	}

	readMobileList(query: any = null, forceReload = false) {
		this.useMobileList();
		return this.read(query, forceReload);
	}

	save(item: any, isForceCreate = false) {
		return this.commonService.save(item, saleOrderSaveApiPath(), isForceCreate);
	}

	importMasanFile(file: File, wareHouse: string) {
		const apiPath = {
			postImport: {
				method: 'UPLOAD',
				url: () => 'SALE/Order/ImportFile?Kho=' + wareHouse,
			},
		};
		return this.commonService.import(apiPath, file);
	}

	mergeOrders(body: any) {
		return this.runAction('POST', 'MergeOrders/', body);
	}

	mergePosOrders(body: any) {
		return this.runAction('POST', 'MergePosOrders/', body);
	}

	splitOrder(body: any) {
		return this.runAction('POST', 'SplitOrder/', body);
	}

	createReceipt(body: any) {
		return this.runAction('POST', 'CreateReceipt/', body);
	}

	submitSalesmanOrdersForApproval(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'SubmitSalesmanOrdersForApproval/', postDTO);
	}

	saleSalemanReport(query?: any) {
		return this.runAction('GET', 'SaleSalemanReport/', query);
	}

	saleProductReport(query?: any) {
		return this.runAction('GET', 'SaleProductReport/', query);
	}

	saleOutletReport(query?: any) {
		return this.runAction('GET', 'SaleOutletReport/', query);
	}

	exportSaleOutletReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'SALE/Order/ExportSaleOutletReport/',
				},
			},
			query
		);
	}

	exportSaleSalemanReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'SALE/Order/ExportSaleSalemanReport/',
				},
			},
			query
		);
	}

	exportSaleProductReport(query?: any) {
		return this.commonService.export(
			{
				getExport: {
					method: 'GET',
					url: () => 'SALE/Order/ExportSaleProductReport/',
				},
			},
			query
		);
	}

	readServer(query: any = null) {
		const customList = this.listPathForMode();
		if (!customList) {
			return super.readServer(query);
		}
		const that = this;
		return new Promise(function (resolve, reject) {
			that.commonService
				.connect('GET', customList, query)
				.toPromise()
				.then((data: any) => {
					const result = { count: data.length, data: data };
					if (that.allowCache && that.cacheConfig?.enable) {
						that.cacheConfig.query = query;
						that.commonService.env.setStorage(customList, data, that.cacheConfig, that.serviceName);
					}
					resolve(result);
				})
				.catch((err) => {
					that.commonService.checkError(err);
					reject(err);
				});
		});
	}

	submitOrdersForApproval(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'SubmitOrdersForApproval/', postDTO);
	}
	approveOrders(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'ApproveOrders/', postDTO);
	}
	disapproveOrders(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'DisapproveOrders/', postDTO);
	}
	cancelOrders(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'CancelOrders/', postDTO);
	}

	importDetailFile(id: string | number, fileToUpload: File) {
		const formData = new FormData();
		formData.append('fileKey', fileToUpload, fileToUpload.name);
		return this.commonService.connect('UPLOAD', 'SALE/Order/ImportDetailFile/' + id, formData).toPromise();
	}

	importDetail(fileToUpload: File, id: string | number) {
		return this.importDetailFile(id, fileToUpload);
	}

	saleOrderReport(query?: any) {
		return this.runAction('GET', 'SaleOrderReport/', query);
	}

	customerPicker(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/CustomerPicker', query);
	}

	itemSearch(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/ItemSearch/', query);
	}

	masanImport(query?: any) {
		return this.runAction('GET', 'MasanImport', query);
	}

	shippingList(query?: any) {
		return this.runAction('GET', 'ShippingList', query);
	}

	posOrder(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/POS_Order', query).toPromise();
	}

	checkPOSNewOrderLines(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/CheckPOSNewOrderLines/', query).toPromise();
	}

	checkPOSModifiedDate(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/CheckPOSModifiedDate', query).toPromise();
	}

	getOrdersPOS(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/GetOrdersPOS', query).toPromise();
	}

	exportPOSOrderList(query?: any) {
		return this.commonService.connect('GET', 'SALE/Order/ExportPOSOrderList', query).toPromise();
	}

	splitPosOrder(postItem: any) {
		return this.commonService.connect('POST', 'SALE/Order/SplitPosOrder/', postItem).toPromise();
	}

	toggleBillStatus(postDTO: any) {
		return this.commonService.connect('POST', 'SALE/Order/toggleBillStatus/', postDTO).toPromise();
	}

	cancelReduceOrderLines(cancelData: any) {
		return this.commonService.connect('POST', 'SALE/Order/CancelReduceOrderLines/', cancelData).toPromise();
	}

	updatePosOrderDiscount(postDTO: any) {
		return this.commonService.connect('POST', 'SALE/Order/UpdatePosOrderDiscount/', postDTO).toPromise();
	}
}
