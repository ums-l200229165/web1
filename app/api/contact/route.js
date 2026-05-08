import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validasi input
    if (!name || !email || !subject || !message) {
      return Response.json(
        { error: 'Semua field harus diisi' },
        { status: 400 }
      );
    }

    // Konfigurasi transporter (menggunakan Gmail atau email service lain)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.NEXT_PUBLIC_EMAIL_USER || 'masrezzapkj@gmail.com',
        pass: process.env.NEXT_PUBLIC_EMAIL_PASSWORD || process.env.EMAIL_PASSWORD,
      },
    });

    // Email ke pemilik website
    const mailOptions = {
      from: email,
      to: 'masrezzapkj@gmail.com',
      subject: `Pesan Baru dari Portfolio: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563EB;">Pesan Baru dari Portfolio</h2>
          <p><strong>Nama:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <h3>Pesan:</h3>
          <p style="white-space: pre-wrap; color: #374151;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280; font-size: 12px;">Email ini dikirim dari form kontak di portfolio Rezza Fahlevi</p>
        </div>
      `,
    };

    // Email konfirmasi ke pengirim
    const confirmationEmail = {
      from: 'masrezzapkj@gmail.com',
      to: email,
      subject: 'Terima Kasih - Pesan Anda Telah Diterima',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563EB;">Terima Kasih, ${name}!</h2>
          <p>Kami telah menerima pesan Anda dengan baik. Tim kami akan segera merespons dalam waktu 24 jam.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <h3>Detail Pesan Anda:</h3>
          <p><strong>Subject:</strong> ${subject}</p>
          <p style="white-space: pre-wrap; color: #374151;">${message}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="color: #6b7280;">Salam hormat,<br>Rezza Fahlevi</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    await transporter.sendMail(confirmationEmail);

    return Response.json(
      { success: true, message: 'Pesan berhasil dikirim! Terima kasih telah menghubungi kami.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return Response.json(
      { error: 'Gagal mengirim pesan. Silakan coba lagi nanti.' },
      { status: 500 }
    );
  }
}
