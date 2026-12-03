import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Please complete every field.' },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.NEXT_PUBLIC_EMAIL_USER || 'masrezzapkj@gmail.com',
        pass: process.env.NEXT_PUBLIC_EMAIL_PASSWORD || process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: email,
      to: 'masrezzapkj@gmail.com',
      subject: `New portfolio message: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563EB;">New portfolio message</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <h3>Message:</h3>
          <p style="white-space: pre-wrap; color: #374151;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280; font-size: 12px;">Sent from the contact form on Rezza Fahlevi's portfolio.</p>
        </div>
      `,
    };

    const confirmationEmail = {
      from: 'masrezzapkj@gmail.com',
      to: email,
      subject: 'Thank you — your message has been received',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563EB;">Thank you, ${name}!</h2>
          <p>Your message has been received. I will get back to you within 24 hours.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <h3>Your message:</h3>
          <p><strong>Subject:</strong> ${subject}</p>
          <p style="white-space: pre-wrap; color: #374151;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280;">Best regards,<br>Rezza Fahlevi</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    await transporter.sendMail(confirmationEmail);

    return Response.json(
      { success: true, message: 'Your message has been sent. Thank you for reaching out.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return Response.json(
      { error: 'Your message could not be sent. Please try again later.' },
      { status: 500 }
    );
  }
}
