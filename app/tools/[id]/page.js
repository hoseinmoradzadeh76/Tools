
import Footer from "@/components/footer/Footer";
import HeaderOtherPages from "@/components/header/HeaderOtherPages";
import ToolsContent from "@/components/tools/ToolsContent";

export default async function Page({ params }) {
  const { id } = params;
  const res = await fetch(`http://localhost:3000/data/tools.json`);
  const tools = await res.json()
  const tool = tools.find(tool => tool.id == id);
  if (!tool) {
    return <div>ابزار پیدا نشد</div>;
  }

  return (
    <>
      <HeaderOtherPages />
      <ToolsContent icon={tool.icon} name={tool.name} />
      <Footer />
    </>
  );
}
