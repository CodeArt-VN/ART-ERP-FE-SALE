import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { SaleOrderDetailPage } from './sale-order-detail.page';

describe('SaleOrderDetailPage', () => {
	let component: SaleOrderDetailPage;
	let fixture: ComponentFixture<SaleOrderDetailPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [SaleOrderDetailPage],
			schemas: [CUSTOM_ELEMENTS_SCHEMA],
		}).compileComponents();
	}));

	beforeEach(() => {
		fixture = TestBed.createComponent(SaleOrderDetailPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
