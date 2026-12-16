import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Section";
import { notFoundPage } from "@/content/site";

export const metadata = { title: notFoundPage.title, robots: { index: false } };

export default function NotFound() {
  return (
    <section className="studio-grain flex min-h-[70vh] items-center bg-dark-surface pt-32 pb-section text-dark-on-surface">
      <Container>
        <div className="flex max-w-2xl flex-col items-start gap-gutter-lg">
          <h1 className="font-display text-display-xl-mobile text-balance lg:text-display-xl">
            {notFoundPage.title}
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">{notFoundPage.body}</p>
          <ButtonLink href="/" arrow>
            {notFoundPage.button}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
