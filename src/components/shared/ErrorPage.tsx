//COMPONENTE FEITO COM IA

import { CircleAlert } from "lucide-react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();

  let title = "Algo deu errado";
  let message = "Não foi possível carregar esta página.";

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? "Página não encontrada" : title;
    message = `Erro ${error.status}: ${error.statusText}`;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-control-inset bg-neutral-50 p-card-inset text-center text-body">
      <span className="grid size-12 place-items-center rounded-sm border border-border-soft bg-base-50 text-base-600 shadow-soft">
        <CircleAlert aria-hidden="true" size={24} />
      </span>
      <h1 className="text-page-title text-neutral-950">{title}</h1>
      <p className="text-body text-neutral-800">{message}</p>
      <Link
        className="rounded-sm border border-border-soft px-control-inline py-control-block text-action text-base-600 shadow-soft transition-colors hover:bg-base-50 hover:text-base-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600"
        to="/"
      >
        Voltar ao início
      </Link>
    </main>
  );
}
