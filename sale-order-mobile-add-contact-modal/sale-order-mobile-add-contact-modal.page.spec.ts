import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular/lazy';

import { SaleOrderMobileAddContactModalPage } from './sale-order-mobile-add-contact-modal.page';

describe('SaleOrderMobileAddContactModalPage', () => {
	let component: SaleOrderMobileAddContactModalPage;
	let fixture: ComponentFixture<SaleOrderMobileAddContactModalPage>;

	beforeEach(waitForAsync(() => {
		TestBed.configureTestingModule({
			declarations: [SaleOrderMobileAddContactModalPage],
			imports: [IonicModule.forRoot()],
		}).compileComponents();

		fixture = TestBed.createComponent(SaleOrderMobileAddContactModalPage);
		component = fixture.componentInstance;
		fixture.detectChanges();
	}));

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});
