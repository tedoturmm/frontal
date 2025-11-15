const net = require('net');

class RGBService {
  constructor() {
    this.client = null;
    this.connected = false;
    this.devices = [];
    this.PROTOCOL_VERSION = 5;
  }

  async connect() {
    return new Promise((resolve) => {
      try {
        this.client = new net.Socket();
        
        this.client.connect(6742, 'localhost', async () => {
          console.log('✅ Connected to OpenRGB SDK Server');
          
          // Send protocol version
          const buffer = Buffer.alloc(8);
          buffer.writeUInt32LE(this.PROTOCOL_VERSION, 0);
          buffer.writeUInt32LE(0, 4); // Command ID for set protocol version
          this.client.write(buffer);
          
          this.connected = true;
          await this.loadDevices();
          resolve(true);
        });

        this.client.on('error', (err) => {
          console.log('⚠️  OpenRGB not available:', err.message);
          this.connected = false;
          resolve(false);
        });

        this.client.on('close', () => {
          console.log('OpenRGB connection closed');
          this.connected = false;
        });

        // Timeout after 2 seconds
        setTimeout(() => {
          if (!this.connected) {
            this.client.destroy();
            resolve(false);
          }
        }, 2000);
      } catch (error) {
        console.log('⚠️  OpenRGB not available:', error.message);
        this.connected = false;
        resolve(false);
      }
    });
  }

  async loadDevices() {
    if (!this.connected) return [];
    
    try {
      // Request device count
      const buffer = Buffer.alloc(4);
      buffer.writeUInt32LE(0, 0); // Command: Get Controller Count
      this.client.write(buffer);
      
      // For now, return mock data until we implement full protocol
      this.devices = [
        {
          id: 0,
          name: 'RGB Device',
          type: 'Motherboard',
          vendor: 'OpenRGB',
          description: 'RGB Controller',
          location: 'SDK Server',
        }
      ];
      
      return this.devices;
    } catch (error) {
      console.error('Error loading devices:', error);
      return [];
    }
  }

  async getDevices() {
    if (!this.connected) {
      await this.connect();
    }
    return this.devices;
  }

  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      red: parseInt(result[1], 16),
      green: parseInt(result[2], 16),
      blue: parseInt(result[3], 16),
    } : { red: 0, green: 0, blue: 0 };
  }

  disconnect() {
    if (this.client) {
      this.client.destroy();
      this.connected = false;
      console.log('Disconnected from OpenRGB');
    }
  }
}

module.exports = new RGBService();
