export const metadata = {
  title: "Staff portal",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return <div className="staff-portal">{children}</div>;
}
