"use strict";
// ==========================================
// 3PL SHIPPING CARRIER ABSTRACTION LAYER
// ==========================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShiprocketAdapter = exports.BlueDartAdapter = exports.DelhiveryAdapter = void 0;
exports.getCarrierAdapter = getCarrierAdapter;
// ==========================================
// 1. DELHIVERY ADAPTER IMPLEMENTATION
// ==========================================
class DelhiveryAdapter {
    providerName = "DELHIVERY";
    async generateAwb(orderNumber, destinationAddress, parcel) {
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
    async cancelShipment(awbNumber) {
        // API Call: POST https://track.delhivery.com/api/p/edit (Cancellation)
        return true;
    }
}
exports.DelhiveryAdapter = DelhiveryAdapter;
// ==========================================
// 2. BLUE DART ADAPTER IMPLEMENTATION
// ==========================================
class BlueDartAdapter {
    providerName = "BLUE_DART";
    async generateAwb(orderNumber, destinationAddress, parcel) {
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
    async cancelShipment(awbNumber) {
        return true;
    }
}
exports.BlueDartAdapter = BlueDartAdapter;
// ==========================================
// 3. SHIPROCKET AGGREGATOR ADAPTER
// ==========================================
class ShiprocketAdapter {
    providerName = "SHIPROCKET";
    async generateAwb(orderNumber, destinationAddress, parcel) {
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
    async cancelShipment(awbNumber) {
        return true;
    }
}
exports.ShiprocketAdapter = ShiprocketAdapter;
// ==========================================
// CARRIER FACTORY MANAGER
// ==========================================
function getCarrierAdapter(provider) {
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
