import { Component, ChangeDetectionStrategy } from '@angular/core';
import { NavController, ModalController, AlertController, LoadingController, PopoverController } from '@ionic/angular/lazy';
import { EnvService } from 'src/app/services/core/env.service';
import { PageBase } from 'src/app/page-base';
import { Location } from '@angular/common';
import { lib } from 'src/app/services/static/global-functions';
import { SALE_QuotationService } from '../.services/sale-quotation.service';
import { SYS_ConfigService } from 'src/app/services/custom/system-config.service';
@Component({
	selector: 'app-sale-quotation',
	templateUrl: 'sale-quotation.page.html',
	styleUrls: ['sale-quotation.page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	standalone: false,
})
export class SaleQuotationPage extends PageBase {
	statusList: any = [];
	constructor(
		public pageProvider: SALE_QuotationService,
		public sysConfigService: SYS_ConfigService,
		public modalController: ModalController,
		public popoverCtrl: PopoverController,
		public alertCtrl: AlertController,
		public loadingController: LoadingController,
		public env: EnvService,
		public navCtrl: NavController,
		public location: Location
	) {
		super();
	}

	preLoadData(event) {
		super.preLoadData(event);
		this.query.Type = 'PurchaseRequest';
		if (!this.sort.Id) {
			this.sort.Id = 'Id';
			this.sortToggle('Id', true);
		}
		Promise.all([this.env.getStatus('PurchaseQuotation'), this.sysConfigService.getConfig(this.env.selectedBranch, ['PRUsedApprovalModule'])]).then((values) => {
			this.statusList = values[0];
			if (values[1]) {
				this.pageConfig = {
					...this.pageConfig,
					...values[1],
				};
			}
			super.preLoadData(event);
		});
	}

	loadedData(event) {
		this.items.forEach((i) => {
			i.RequestBranchName = this.env.branchList.find((d) => d.Id == i.IDRequestBranch)?.Name;
			i.StatusText = lib.getAttrib(i.Status, this.statusList, 'Name', '--', 'Code');
			i.StatusColor = lib.getAttrib(i.Status, this.statusList, 'Color', 'dark', 'Code');
		});
		super.loadedData(event);
		console.log(this.items);
	}

	confirm() {
		let Ids = this.selectedItems.map((d) => d.Id);
		this.env.showPrompt(null, null, 'Do you want to confirm?').then((_) => {
			this.env
				.showLoading('Please wait for a few moments', this.pageProvider.confirm({ Ids: Ids }))
				.then((x) => {
					this.env.showMessage('Confirmed', 'success');
					this.refresh();
				})
				.catch((x) => {
					this.env.showMessage('Failed', 'danger');
				});
		});
	}

	submitForApproval() {
		if (this.submitAttempt) return;
		this.env
			.showPrompt(
				{
					code: 'Are you sure you want to submit the selected {value} quotation(s) for approval?',
					value: this.selectedItems.length,
				},
				null,
				{ code: 'Submit {value} quotation(s) for approval', value: this.selectedItems.length }
			)
			.then((_) => {
				this.submitAttempt = true;
				let postDTO = { Ids: [] };
				postDTO.Ids = this.selectedItems.map((e) => e.Id);

				this.pageProvider
					.submit(postDTO)
					.then((savedItem: any) => {
						this.env.publishEvent({
							Code: this.pageConfig.pageName,
						});
						this.submitAttempt = false;

						if (savedItem > 0) {
							this.env.showMessage('{value} quotations sent for approval', 'success', savedItem);
						} else {
							this.env.showMessage('Please check again, quotations must have at least 1 item to be approved', 'warning');
						}
					})
					.catch((err) => {
						this.submitAttempt = false;
						console.log(err);
					});
			});
	}

	approve() {
		if (this.submitAttempt) return;

		this.env
			.showPrompt({ code: 'Are you sure you want to approve the selected {value} quotation(s)?', value: this.selectedItems.length }, null, {
				code: 'Approve {value} quotation(s)',
				value: this.selectedItems.length,
			})
			.then((_) => {
				this.submitAttempt = true;
				let postDTO = { Ids: [] };
				postDTO.Ids = this.selectedItems.map((e) => e.Id);

				this.pageProvider
					.approve(postDTO)
					.then((savedItem: any) => {
						this.env.publishEvent({
							Code: this.pageConfig.pageName,
						});
						this.submitAttempt = false;

						if (savedItem > 0) {
							this.env.showMessage('{value} quotations approved', 'success', savedItem);
						} else {
							this.env.showMessage('Please check again, quotations must have at least 1 item to be approved', 'warning');
						}
					})
					.catch((err) => {
						this.submitAttempt = false;
						console.log(err);
					});
			});
	}

	disapprove() {
		if (this.submitAttempt) return;
		this.env
			.showPrompt({ code: 'Are you sure you want to reject the selected {value} quotation(s)?', value: this.selectedItems.length }, null, {
				code: 'Reject {value} quotation(s)',
				value: this.selectedItems.length,
			})
			.then((_) => {
				this.submitAttempt = true;
				let postDTO = { Ids: [] };
				postDTO.Ids = this.selectedItems.map((e) => e.Id);

				this.pageProvider
					.disapprove(postDTO)
					.then((savedItem: any) => {
						this.env.publishEvent({
							Code: this.pageConfig.pageName,
						});
						this.env.showMessage('Saving completed!', 'success');
						this.submitAttempt = false;
					})
					.catch((err) => {
						this.submitAttempt = false;
						console.log(err);
					});
			});
	}
}
