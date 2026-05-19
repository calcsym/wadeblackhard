import { generateAccessToken, paypal } from '../lib/paypal';

const mockFetch = jest.fn();

global.fetch = mockFetch as jest.Mock;

beforeEach(() => {
  mockFetch.mockReset();
});

// Test to generate access token from paypal
test('generates token from paypal', async () => {
  mockFetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ access_token: 'test-access-token' }),
  });

  const tokenResponse = await generateAccessToken();

  expect(typeof tokenResponse).toBe('string');
  expect(tokenResponse.length).toBeGreaterThan(0);
  expect(mockFetch).toHaveBeenCalledWith(
    expect.stringContaining('/v1/oauth2/token'),
    expect.objectContaining({
      method: 'POST',
      body: 'grant_type=client_credentials',
    })
  );
});

// Test to create a paypal order
test('creates a paypal order', async () => {
  const price = 10.0;

  mockFetch
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ access_token: 'test-access-token' }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 'ORDER-123', status: 'CREATED' }),
    });

  const orderResponse = await paypal.createOrder(price);

  expect(orderResponse).toHaveProperty('id');
  expect(orderResponse).toHaveProperty('status');
  expect(orderResponse.status).toBe('CREATED');
  expect(mockFetch).toHaveBeenLastCalledWith(
    expect.stringContaining('/v2/checkout/orders'),
    expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({
        Authorization: 'Bearer test-access-token',
      }),
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'USD',
              value: price,
            },
          },
        ],
      }),
    })
  );
});

// Test to capture payment with mock order
test('simulate capturing a payment from an order', async () => {
  const orderId = '100';

  const mockCapturePayment = jest
    .spyOn(paypal, 'capturePayment')
    .mockResolvedValue({
      status: 'COMPLETED',
    });

  const captureResponse = await paypal.capturePayment(orderId);
  expect(captureResponse).toHaveProperty('status', 'COMPLETED');

  mockCapturePayment.mockRestore();
});
