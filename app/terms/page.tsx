import { LegalPage } from "@/components/layout/LegalPage";
import { Placeholder } from "@/components/ui/Placeholder";
import { brand, business } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: `The terms for using the ${brand.name} website, including important information about its travel content.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" path="/terms">
      <p>
        These terms apply to your use of {brand.domain}, operated by{" "}
        {business.legalName ?? <Placeholder>Legal business name</Placeholder>}.
        By using the site you agree to them.
      </p>

      <h2>Independent travel service</h2>
      <p>
        {brand.name} is not an airline. We are not affiliated with, endorsed
        by, or acting as customer service for JetBlue or any other airline
        unless stated expressly.
      </p>

      <h2>General information only</h2>
      <p>
        Route, aircraft, cabin and ride information on this website is general
        reference. It is not a live schedule, a fare quote, or a guarantee of
        availability. Airline fare rules and operator conditions control.
      </p>

      <h2>No booking is made through this website</h2>
      <p>
        You cannot buy a ticket or reserve a vehicle on this website. Speaking
        with us by phone does not create a booking until it is confirmed.
      </p>

      <h2>Fees, changes and refunds</h2>
      <p>
        <Placeholder>
          Service fees, payment, cancellation, change and refund terms for
          flights and cabs, to be provided by the business
        </Placeholder>
      </p>

      <h2>Registration and availability</h2>
      <p>
        Services may not be available in all states.{" "}
        {business.licensing ?? (
          <Placeholder>Seller of travel registrations, as required</Placeholder>
        )}
      </p>

      <h2>Accuracy</h2>
      <p>
        We try to keep information accurate and current, but we do not warrant
        that it is complete or error-free. Content may change without notice.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The site&rsquo;s text, design, and logo are owned by us or our licensors.
        You may view the site for personal, non-commercial purposes but may not
        copy or reuse it without permission.
      </p>

      <h2>Third-party names</h2>
      <p>
        Any other company names mentioned belong to their owners. {brand.name}{" "}
        is not affiliated with those companies unless stated expressly.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        <Placeholder>
          Limitation of liability, governing law, and dispute terms to be
          drafted or confirmed by counsel.
        </Placeholder>
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. Continued use of the site after a change
        means you accept the updated terms.
      </p>
    </LegalPage>
  );
}
