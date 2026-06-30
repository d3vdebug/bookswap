import nodemailer from 'nodemailer';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/bookswap');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export const sendOrderEmail = async (orderDetails) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: orderDetails.buyerEmail,
      subject: `Order Confirmed - ${orderDetails.bookTitle}`,
      html: `
        <h2>Order Confirmed!</h2>
        <p>Hi ${orderDetails.buyerName},</p>
        <p>Your order for <strong>${orderDetails.bookTitle}</strong> has been placed successfully.</p>
        <h3>Order Details:</h3>
        <ul>
          <li><strong>Book:</strong> ${orderDetails.bookTitle}</li>
          <li><strong>Author:</strong> ${orderDetails.bookAuthor}</li>
          <li><strong>Price:</strong> ₹${orderDetails.price}</li>
          <li><strong>Seller:</strong> ${orderDetails.sellerName}</li>
          <li><strong>Seller Contact:</strong> ${orderDetails.sellerEmail}</li>
        </ul>
        <p>Please contact the seller for pickup/delivery arrangements.</p>
        <p>Thank you for using BookSwap!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Email error:', error);
  }
};

export default connectDB;
