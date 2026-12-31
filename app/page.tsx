import Page from "@/components/page";

export default async function Home() {
  return (
    <Page title="Home2">
      <div className="p-4 rounded border border-gray-300 shadow-sm">
        <h2 className="text-xl font-bold">New game released</h2>
        <span>Lorem Ipsum.</span>
      </div>
    </Page>
  );
}
