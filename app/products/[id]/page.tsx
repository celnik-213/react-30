interface Props {
    params: Promise<{ id: string }>;
  }
  
  export default async function Product({ params }: Props) {
    const { id } = await params;   // ← to jest najważniejsze
  
    return (
      <div>
        <h1>Produkt: {id}</h1>
        <p>Strona produktu o ID: <strong>{id}</strong></p>
        <p>Pełny URL: /products/{id}</p>
      </div>
    );
  }