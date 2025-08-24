export interface AddressResponse {
  presentAddresses: string[];
  userId: string;
}

class AddressService {
  private baseUrl = 'http://127.0.0.1:5000';

  async getAddresses(userId: string): Promise<AddressResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/get-addresses/${userId}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch addresses: ${response.status} ${response.statusText}`);
      }
      
      const data: AddressResponse = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching addresses:', error);
      throw new Error(error instanceof Error ? error.message : 'Failed to fetch addresses');
    }
  }

  // Helper method to parse address strings into more readable format
  parseAddress(address: string): { name: string; fullAddress: string } {
    // Split by the first occurrence of a city/state pattern
    const parts = address.split(/,\s*(?=[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*,)/);
    
    if (parts.length >= 2) {
      const name = parts[0].trim();
      const fullAddress = address;
      return { name, fullAddress };
    }
    
    // Fallback: use first part as name
    const addressParts = address.split(',');
    const name = addressParts[0].trim();
    return { name, fullAddress: address };
  }
}

export const addressService = new AddressService();
