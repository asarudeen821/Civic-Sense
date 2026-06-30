const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

class QRCodeService {
  // Generate QR code for app download/access
  static async generateAppQRCode(appUrl) {
    try {
      const qrCodePath = path.join(__dirname, '../public/qr-code.png');
      
      // Generate QR code
      await QRCode.toFile(qrCodePath, appUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: '#2563eb',  // Blue color
          light: '#ffffff'
        }
      });

      console.log('✅ QR Code generated successfully');
      return qrCodePath;
    } catch (error) {
      console.error('Error generating QR code:', error);
      throw error;
    }
  }

  // Generate QR code as data URL
  static async generateQRCodeDataURL(data) {
    try {
      const qrCodeDataURL = await QRCode.toDataURL(data, {
        width: 300,
        margin: 2
      });
      return qrCodeDataURL;
    } catch (error) {
      console.error('Error generating QR code data URL:', error);
      throw error;
    }
  }

  // Generate QR code for specific issue
  static async generateIssueQRCode(issueId, baseUrl) {
    try {
      const issueUrl = `${baseUrl}/issues/${issueId}`;
      const qrCode = await this.generateQRCodeDataURL(issueUrl);
      return qrCode;
    } catch (error) {
      console.error('Error generating issue QR code:', error);
      throw error;
    }
  }
}

module.exports = QRCodeService;
