import { supportContact } from "@/lib/config";

const whatsappHref = `https://wa.me/${supportContact.whatsapp.replace(/\D/g, "")}`;

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-[190] flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:right-6 sm:bottom-6"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="size-7 fill-current"
      >
        <path d="M17.472 14.382c-.297-.139-1.633-.797-1.886-.897-.253-.099-.437-.148-.62.15-.183.297-.708.897-.867 1.081-.16.183-.32.206-.592.069-.272-.139-1.147-.423-2.184-1.348-.807-.72-1.352-1.609-1.512-1.881-.16-.272-.017-.42.121-.557.124-.123.272-.32.408-.48.136-.159.181-.272.272-.449.09-.176.045-.331-.023-.48-.069-.148-.62-1.494-.85-2.047-.224-.535-.451-.463-.62-.472l-.528-.009c-.181 0-.47.069-.715.331-.245.272-.934.913-.934 2.226 0 1.312.957 2.581 1.09 2.76.136.181 1.882 2.873 4.566 4.027.638.275 1.137.439 1.526.561.64.203 1.223.174 1.684.106.514-.076 1.633-.668 1.864-1.313.23-.644.23-1.196.16-1.313-.069-.118-.253-.19-.55-.331m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
      </svg>
    </a>
  );
}
