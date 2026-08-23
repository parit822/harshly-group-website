import { NextResponse } from "next/server";
import { transporter } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      business,
      subject,
      message,
    } = body;

    // Basic validation
    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !business ||
      !subject ||
      !message
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill all required fields.",
        },
        {
          status: 400,
        }
      );
    }

    const html = `
      <div style="font-family:Arial,sans-serif;padding:20px">
        <h2 style="color:#ea580c;">New Contact Inquiry</h2>

        <table cellpadding="8" cellspacing="0" border="1" style="border-collapse:collapse;width:100%;">
          <tr>
            <td><strong>First Name</strong></td>
            <td>${firstName}</td>
          </tr>

          <tr>
            <td><strong>Last Name</strong></td>
            <td>${lastName}</td>
          </tr>

          <tr>
            <td><strong>Email</strong></td>
            <td>${email}</td>
          </tr>

          <tr>
            <td><strong>Phone</strong></td>
            <td>${phone}</td>
          </tr>

          <tr>
            <td><strong>Company</strong></td>
            <td>${company || "-"}</td>
          </tr>

          <tr>
            <td><strong>Business</strong></td>
            <td>${business}</td>
          </tr>

          <tr>
            <td><strong>Subject</strong></td>
            <td>${subject}</td>
          </tr>

          <tr>
            <td><strong>Message</strong></td>
            <td>${message}</td>
          </tr>
        </table>

        <br/>

        <p>
          Submitted from Harshly Group Website
        </p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_TO,
      subject: `Harshly Website Contact - ${subject}`,
      html,
      replyTo: email,
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}