export interface Project {
  id: string | number;
  title: string;
  category: string;
  client: string;
  description: string;
  tags: string[];
  image?: string;
  imageBg?: string;
  link?: string;
}

export const projectsData: Project[] = [
  {
    id: 5,
    title: "O Mundo das Sucatas",
    category: "Peças de desmontagem",
    client: "RuiParts",
    description:
      "Loja de peças de sucata com pesquisa por marca, modelo, ano, combustível, VIN e referência. O pedido fica registado e o pátio confirma.",
    tags: ["Next.js", "React", "Supabase", "TypeScript"],
    image: "/projects/ruiparts.jpg",
    link: "https://ruiparts-mmui.vercel.app",
  },
  {
    id: 1,
    title: "Loja 19 - E-Commerce",
    category: "E-Commerce",
    client: "Loja 19",
    description:
      "Plataforma de comércio eletrónico completa com integração de pagamentos e painel de gestão de produtos.",
    tags: ["Next.js", "Tailwind CSS", "Stripe", "TypeScript"],
    image: "/projects/loja19.jpg",
    link: "https://loja19domercado.pt",
  },
  {
    id: 3,
    title: "Nortecargo - Empresa de Mudanças",
    category: "Portal Web",
    client: "Nortecargo",
    description:
      "Site com formulário de contacto e orçamento automatizado a pedido do cliente.",
    tags: ["Next.js", "React", "Tailwind CSS", "API REST"],
    image: "/projects/nortecargo.jpg",
    link: "https://www.nortecargo.com",
  },
];
