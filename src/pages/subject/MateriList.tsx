import { BabList } from "../../components/BabList.tsx";
import { PageHeader } from "../../components/PageHeader.tsx";
import { useSubject } from "../../subject/context.ts";

export default function MateriList() {
  const { subject, entry } = useSubject();
  return (
    <>
      <PageHeader title={`${entry.materi.length} bab, urut dari dasar`}>Baca berurutan. Bab yang selesai akan distabilo.</PageHeader>
      <BabList subject={subject} />
    </>
  );
}
