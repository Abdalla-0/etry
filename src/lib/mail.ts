import { Routes } from "@/constants/enums";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// send verification email
export const sendVerificationEmail = async (email: string, token: string) => {
  const link = `${process.env.DOMAIN}${Routes.VERIFY}?token=${token}`;
  resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Verifiy your email",
    html: `
    <div>
    <a href="${link}">Click here to verify your email</a>
    </div>
    `,
  });
};

// send reset password email
export const sendResetPasswordEmail = async (email: string, token: string) => {
  const link = `${process.env.DOMAIN}${Routes.RESET_PASSWORD}?token=${token}`;
  resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Reset your password",
    html: `
    <div>
    <a href="${link}">Click here to reset your password</a>
    </div>
    `,
  });
};

// send two step email
export const sendTwoStepEmail = async (email: string, token: string) => {
  resend.emails.send({
    from: "onboarding@resend.dev",
    to: email,
    subject: "Two Step Code",
    html: `
    <div>
    <h1>Code: ${token}</h1>
    </div>
    `,
  });
};
