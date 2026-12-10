import { getTranslations } from "next-intl/server";

import { SolutionCTASection } from "@/shared";
import { CALENDAR_URL, SCHOOLS_SIGNUP_URL } from "@/shared/config/site";

export async function InstitutionsCTASection() {
  const t = await getTranslations("InstitutionsCTA");

  return (
    <SolutionCTASection
      actions={[
        {
          href: SCHOOLS_SIGNUP_URL,
          label: t("primaryButton"),
        },
        {
          href: CALENDAR_URL,
          label: t("secondaryButton"),
          variant: "secondary",
        },
      ]}
      description={t("description")}
      title={t("title")}
    />
  );
}
