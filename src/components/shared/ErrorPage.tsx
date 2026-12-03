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
    <main className="flex min-h-dvh flex-col items-center justify-center gap-group-gap bg-neutral-100 p-page-inset text-center text-body">
      <span className="grid size-14 place-items-center rounded-sm border border-danger-200 bg-danger-50 text-danger-600 shadow-soft">
        <CircleAlert aria-hidden="true" size={24} />
      </span>
      <div className="flex max-w-lg flex-col gap-inline-gap">
        <h1 className="text-page-title text-neutral-950">{title}</h1>
        <p className="text-body text-neutral-600">{message}</p>
      </div>
      <Link
        className="inline-flex items-center justify-center rounded-sm border border-border-soft bg-neutral-50 px-control-inline py-control-block text-action text-neutral-900 shadow-soft transition-colors hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-base-600"
        to="/"
      >
        Voltar ao início
      </Link>
    </main>
  );
}
