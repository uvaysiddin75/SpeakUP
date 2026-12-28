"use client";

import { useCallback, useState } from "react";
import { useLocale } from "next-intl";
import { Award } from "lucide-react";
import { CertificateNameForm } from "@/components/certificate/name-form";
import { T } from "@/components/certificate/texts";
import { pick } from "@/components/profile/texts";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";

export function GetCertificateButton({
  subject,
  name,
  className,
}: {
  subject: string;
  name: string;
  className?: string;
}) {
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <Button variant="accent" className={className} onClick={() => setOpen(true)}>
        <Award className="h-4 w-4" aria-hidden />
        {pick(locale, T.get)}
      </Button>
      <Modal open={open} onClose={close} title={pick(locale, T.get)}>
        <CertificateNameForm subject={subject} name={name} />
      </Modal>
    </>
  );
}
