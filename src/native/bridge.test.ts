import { beforeEach, describe, expect, it, vi } from 'vitest';

const shop = vi.hoisted(() => ({ purchaseProduct: vi.fn(), getPurchases: vi.fn(), restorePurchases: vi.fn() }));
vi.mock('@capgo/native-purchases', () => ({ NativePurchases: shop, PURCHASE_TYPE: { INAPP: 'inapp', SUBS: 'subs' } }));

import { loadSupport, saveSupport } from '../lib/support';
import { buyPlan, buyTip, checkSupporter, restorePurchases } from './bridge';

const plan = { productIdentifier: 'supporter_monthly' };

beforeEach(() => {
  saveSupport({ supporter: false });
  shop.getPurchases.mockResolvedValue({ purchases: [] });
  shop.restorePurchases.mockResolvedValue(undefined);
});

describe('buying', () => {
  it('says what became of the payment', async () => {
    shop.purchaseProduct.mockResolvedValue({});
    expect(await buyTip('tip_1')).toBe('done');
    // Much as the plugin words them, on iPhone and on Android.
    for (const [why, result] of [['User canceled', 'canceled'], ['Transaction pending', 'pending'], ['Purchase is pending', 'pending'], ['Product not found', 'failed']]) {
      shop.purchaseProduct.mockRejectedValue(new Error(why));
      expect(await buyTip('tip_1'), why).toBe(result);
    }
  });

  it('makes no one a Supporter before the plan is paid for', async () => {
    shop.purchaseProduct.mockRejectedValue(new Error('Transaction pending'));
    expect(await buyPlan('monthly')).toBe('pending');
    expect(loadSupport().supporter).toBe(false);
  });
});

describe('a Supporter plan', () => {
  it('stands while the store lists it, even past its date', async () => {
    shop.getPurchases.mockResolvedValue({ purchases: [{ ...plan, isActive: false, subscriptionState: 'inGracePeriod' }] });
    expect(await checkSupporter()).toBe(true);
  });

  it('is kept when the store does not answer, and ends when the store no longer lists it', async () => {
    saveSupport({ supporter: true });
    shop.getPurchases.mockRejectedValue(new Error('offline'));
    expect(await checkSupporter()).toBe(true);
    shop.getPurchases.mockResolvedValue({ purchases: [] });
    expect(await checkSupporter()).toBe(false);
  });

  it('is not called missing when it could not be looked up', async () => {
    expect(await restorePurchases()).toBe('none');
    shop.restorePurchases.mockRejectedValue(new Error('canceled'));
    expect(await restorePurchases()).toBe('failed');
    shop.getPurchases.mockResolvedValue({ purchases: [plan] });
    expect(await restorePurchases()).toBe('back');
  });
});
