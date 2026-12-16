import { CONTACT_EMAIL } from "@/lib/site-data";

export function PolicyRefundBody() {
  return (
    <div className="space-y-3">
      <p>Once a subscription has been activated, it cannot be returned or cancelled for a refund.</p>
      <p>Refunds are given only in the following cases:</p>
      <ul className="list-disc pl-5 space-y-1.5 marker:text-[#E024C3]">
        <li>
          If you are charged multiple times within one month, the extra deductions are eligible for a refund.
        </li>
        <li>
          If a technical issue causes an incorrect charge, for example payment is deducted but the subscription is not
          activated, or the wrong amount is charged.
        </li>
      </ul>
      <p>
        No refund is given for any other reason, including change of mind, partial use, unused periods of a subscription,
        or cancelling after a subscription has been activated.
      </p>
      <p>
        <strong className="text-white">How to request a refund:</strong> Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-cyan-400 hover:underline">
          {CONTACT_EMAIL}
        </a>{" "}
        within 7 days of the charge, from the email address linked to your account, with your order or transaction
        reference and a short description of the issue. Mavren Technologies will review your request and reply within 7
        working days. Approved refunds are returned to your original payment method; how long they take to reach you
        depends on your bank or wallet provider.
      </p>
      <p>
        If money leaves your account but the payment is not confirmed, it is normally returned automatically by your bank
        or wallet provider.
      </p>
    </div>
  );
}