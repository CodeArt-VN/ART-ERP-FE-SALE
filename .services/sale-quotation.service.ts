import { Injectable } from '@angular/core';
import { SALE_QuotationProvider } from 'src/app/services/static/services.service';

@Injectable({ providedIn: 'root' })
export class SALE_QuotationService extends SALE_QuotationProvider {
	confirm(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Confirm/', postDTO);
	}

	submit(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Submit/', postDTO);
	}

	approve(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Approve/', postDTO);
	}

	disapprove(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'Disapprove/', postDTO);
	}

	markSent(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'MarkSent', postDTO);
	}

	newVersion(postDTO: { Ids: number[] }) {
		return this.runAction('POST', 'NewVersion', postDTO);
	}

	extendValidUntil(body: { Id: number; ValidUntilDate: string }) {
		return this.runAction('POST', 'ExtendValidUntil', body);
	}

	approvalForId(id: number, action: 'Submit/' | 'Approve/' | 'Disapprove/' | 'MarkSent') {
		return this.runAction('POST', action, { Ids: [id] });
	}
}