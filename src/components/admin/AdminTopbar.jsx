export default function AdminTopbar({ title }) {
  const date = new Date().toLocaleDateString("en-PH", { dateStyle: "medium" });
  return (
    <header className="h-[66px] bg-white border-b border-line flex items-center
      gap-[14px] px-[15px] md:px-[30px]">
      <div className="grid gap-[3px]">
        <span className="muted-small">HANDATALA / ADMIN</span>
        <strong className="text-[13px]">{title}</strong>
      </div>
      <div className="ml-auto flex items-center gap-[15px] text-[10px] text-muted">
        <span className="hidden md:inline">{date}</span>
        <div className="w-[34px] h-[34px] rounded-full bg-[#e4f4e8]
          text-green font-extrabold grid place-items-center">A</div>
      </div>
    </header>
  );
}