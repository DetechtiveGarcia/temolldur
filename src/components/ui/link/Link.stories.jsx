import Link from "./Link";

export default {
    title: "Components/Link",
    component: Link,
    parameters: { layout: "centered" },
    argTypes:{
        href: {
            control: { type: "text" }
        },
        label: {
            control: { type: "text" }
        }
    }
}

export const Default = {
    args: {
        href: "#services",
        label: "Tjänster"
    }
}

export const InNavigation = {
  render: () => (
    <nav style={{ display: "flex", gap: "1.5rem" }}>
      <Link href="#home" label="Hem" />
      <Link href="#services" label="Tjänster" />
      <Link href="#about" label="Om oss" />
      <Link href="#contact" label="Kontakt" />
    </nav>
  ),
};