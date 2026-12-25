// Servicio Independiente de Donaciones PayPal para Lawlet

export interface DonationConfig {
  paypalUrl: string;
  suggestedAmounts: number[];
  currency: string;
}

export class DonationService {
  private config: DonationConfig = {
    paypalUrl: 'https://paypal.me/lawletdev',
    suggestedAmounts: [50, 100, 250, 500],
    currency: 'MXN'
  };

  public getConfig(): DonationConfig {
    return { ...this.config };
  }

  public setPaypalUrl(url: string) {
    this.config.paypalUrl = url;
  }

  public openDonationUrl(amount?: number) {
    const baseUrl = this.config.paypalUrl;
    const finalUrl = amount ? `${baseUrl}/${amount}` : baseUrl;
    if (typeof window !== 'undefined') {
      window.open(finalUrl, '_blank');
    }
  }
}

export const donationService = new DonationService();
