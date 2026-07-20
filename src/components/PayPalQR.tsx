import Image from "next/image";
import { siteConfig } from "@/data/site";

interface PayPalQRProps {
  title?: string;
  description?: string;
  className?: string;
}

export function PayPalQR({
  title = "Pay with PayPal",
  description = "Scan this QR code with your phone to pay Magnolia Heights Athletics through PayPal.",
  className = "",
}: PayPalQRProps) {
  return (
    <div
      className={`flex flex-col items-center rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm sm:flex-row sm:items-center sm:gap-8 sm:text-left ${className}`}
    >
      <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded-lg bg-white p-2 sm:h-56 sm:w-56">
        <Image
          src={siteConfig.paypalQrPath}
          alt="PayPal QR code for Magnolia Heights Athletics payments"
          fill
          className="object-contain"
          sizes="224px"
        />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-crimson">
          Quick Pay
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold uppercase text-navy">
          {title}
        </h3>
        <p className="mt-2 max-w-md text-sm text-gray-dark">{description}</p>
        <p className="mt-4 text-xs text-gray-dark">
          Include your name and what the payment is for in the PayPal note
          (example: “Chiefs Partner – Business Name”).
        </p>
      </div>
    </div>
  );
}
