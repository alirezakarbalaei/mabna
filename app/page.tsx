import { AssetsTable } from "@/components/assets-table";

export default function Home() {
  return (
    <div className="flex flex-1 items-start justify-center py-16 px-4 bg-zinc-50 font-sans dark:bg-black">
      <AssetsTable />
    </div>
  );
}
