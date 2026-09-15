import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administração | VR Lopes",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
