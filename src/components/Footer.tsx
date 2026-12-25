import { data } from "@/lib/data";
import { container } from "./ui";

export default function Footer() {
  return (
    <footer className={`${container} flex flex-wrap justify-between gap-3 pb-10 font-mono text-[13px] text-faint`}>
      <span>
        © {new Date().getFullYear()} {data.name}
      </span>
      <span>{data.location}</span>
    </footer>
  );
}
