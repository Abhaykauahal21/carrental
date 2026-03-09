const html_to_pdf = require('html-pdf-node');

const generateInvoicePDF = async (booking, car) => {
    let options = { format: 'A4' };
    let file = {
        content: `
        <html>
            <head>
                <style>
                    body { font-family: 'Arial', sans-serif; padding: 40px; color: #333; }
                    .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; }
                    .details { margin-top: 30px; display: flex; justify-content: space-between; }
                    .table { width: 100%; border-collapse: collapse; margin-top: 30px; }
                    .table th, .table td { border: 1px solid #eee; padding: 12px; text-align: left; }
                    .table th { bg-color: #f8f8f8; }
                    .total { text-align: right; margin-top: 30px; font-size: 20px; font-weight: bold; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>INVOICE</h1>
                    <p>CAR RENTAL SERVICE</p>
                </div>
                <div class="details">
                    <div>
                        <h3>Customer Details:</h3>
                        <p>${booking.customer.name}</p>
                        <p>${booking.customer.email}</p>
                        <p>${booking.customer.phone}</p>
                    </div>
                    <div>
                        <h3>Booking Summary:</h3>
                        <p>Booking ID: ${booking._id}</p>
                        <p>Date: ${new Date().toLocaleDateString()}</p>
                    </div>
                </div>
                <table class="table">
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Vehicle</td>
                            <td>${car.brand} ${car.name}</td>
                        </tr>
                        <tr>
                            <td>Duration</td>
                            <td>${new Date(booking.pickupDate).toLocaleDateString()} to ${new Date(booking.returnDate).toLocaleDateString()}</td>
                        </tr>
                        <tr>
                            <td>Pickup Location</td>
                            <td>${booking.pickupLocation}</td>
                        </tr>
                        <tr>
                            <td>Drop Location</td>
                            <td>${booking.dropLocation}</td>
                        </tr>
                        <tr>
                            <td>Driver Mode</td>
                            <td>${booking.driverOption}</td>
                        </tr>
                    </tbody>
                </table>
                <div class="total">
                    Total Amount: ₹${booking.totalAmount.toLocaleString('en-IN')}
                </div>
                <div style="margin-top: 50px; text-align: center; color: #888;">
                    <p>Thank you for your business!</p>
                </div>
            </body>
        </html>
    ` };

    try {
        const pdfBuffer = await html_to_pdf.generatePdf(file, options);
        return pdfBuffer;
    } catch (error) {
        console.error('PDF Generation Failed:', error);
        throw new Error('Invoice generation failed');
    }
};

module.exports = { generateInvoicePDF };
