// ==========================================
// 3PL SHIPPING CARRIER ABSTRACTION LAYER
// ==========================================

export type CarrierProvider = "DELHIVERY" | "BLUE_DART" | "SHIPROCKET";

export interface ShippingAddressInput {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface ParcelDimensions {
  weightKg: number; // e.g. 1.2 kg
  lengthCm: number;
  widthCm: number;
  heightCm: number;
}

export interface AwbGenerationResult {
  carrier: CarrierProvider;
  awbNumber: string;
  labelUrl: string;
  estimatedDeliveryDays: number;
  shippingFee: number;
}

/**
 * 3PL Provider Base Interface
 */
export interface IShippingCarrierAdapter {
  providerName: CarrierProvider;
  generateAwb(
    orderNumber: string,
    destinationAddress: ShippingAddressInput,
    parcel: ParcelDimensions
  ): Promise<AwbGenerationResult>;
  cancelShipment(awbNumber: string): Promise<boolean>;
}

// ==========================================
// 1. DELHIVERY ADAPTER IMPLEMENTATION
// ==========================================
export class DelhiveryAdapter implements IShippingCarrierAdapter {
  providerName: CarrierProvider = "DELHIVERY";

  async generateAwb(
    orderNumber: string,
    destinationAddress: ShippingAddressInput,
    parcel: ParcelDimensions
  ): Promise<AwbGenerationResult> {
    // Scaffold API integration call to Delhivery Express B2C API
    // Endpoint: POST https://track.delhivery.com/api/cmu/create.json
    const mockAwb = `DLH-${Date.now().toString().slice(-8)}`;

    return {
      carrier: this.providerName,
      awbNumber: mockAwb,
      labelUrl: `https://express.delhivery.com/labels/${mockAwb}.pdf`,
      estimatedDeliveryDays: 3,
      shippingFee: 120.0,
    };
  }

  async cancelShipment(awbNumber: string): Promise<boolean> {
    // API Call: POST https://track.delhivery.com/api/p/edit (Cancellation)
    return true;
  }
}

// ==========================================
// 2. BLUE DART ADAPTER IMPLEMENTATION
// ==========================================
export class BlueDartAdapter implements IShippingCarrierAdapter {
  providerName: CarrierProvider = "BLUE_DART";

  async generateAwb(
    orderNumber: string,
    destinationAddress: ShippingAddressInput,
    parcel: ParcelDimensions
  ): Promise<AwbGenerationResult> {
    // Scaffold API integration call to BlueDart Waybill API
    // Endpoint: POST https://netapi.bluedart.com/API-Services/Waybill/WaybillGeneration.svc
    const mockAwb = `BLU-${Math.floor(10000000 + Math.random() * 90000000)}`;

    return {
      carrier: this.providerName,
      awbNumber: mockAwb,
      labelUrl: `https://netapi.bluedart.com/labels/${mockAwb}.pdf`,
      estimatedDeliveryDays: 2,
      shippingFee: 180.0,
    };
  }

  async cancelShipment(awbNumber: string): Promise<boolean> {
    return true;
  }
}

// ==========================================
// 3. SHIPROCKET AGGREGATOR ADAPTER
// ==========================================
export class ShiprocketAdapter implements IShippingCarrierAdapter {
  providerName: CarrierProvider = "SHIPROCKET";

  async generateAwb(
    orderNumber: string,
    destinationAddress: ShippingAddressInput,
    parcel: ParcelDimensions
  ): Promise<AwbGenerationResult> {
    // Scaffold API integration call to Shiprocket API
    // Endpoint: POST https://apiv2.shiprocket.in/v1/external/courier/generate/awb
    const mockAwb = `SR-${Date.now().toString().slice(-10)}`;

    return {
      carrier: this.providerName,
      awbNumber: mockAwb,
      labelUrl: `https://apiv2.shiprocket.in/labels/${mockAwb}.pdf`,
      estimatedDeliveryDays: 4,
      shippingFee: 95.0,
    };
  }

  async cancelShipment(awbNumber: string): Promise<boolean> {
    return true;
  }
}

// ==========================================
// CARRIER FACTORY MANAGER
// ==========================================
export function getCarrierAdapter(provider: CarrierProvider): IShippingCarrierAdapter {
  switch (provider) {
    case "DELHIVERY":
      return new DelhiveryAdapter();
    case "BLUE_DART":
      return new BlueDartAdapter();
    case "SHIPROCKET":
      return new ShiprocketAdapter();
    default:
      throw new Error(`Unsupported 3PL carrier provider: ${provider}`);
  }
}
