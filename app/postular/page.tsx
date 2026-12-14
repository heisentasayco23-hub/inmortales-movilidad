import { Suspense } from "react";
import PostularForm from "./PostularForm";

export default function PostularPage() {
  return (
    <Suspense fallback={<p className="p-6">Cargando formulario...</p>}>
      <PostularForm />
    </Suspense>
  );
}
