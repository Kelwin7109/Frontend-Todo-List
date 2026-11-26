import { Link } from "react-router-dom";

import { Card } from './Card';


function RouteErrorBoundary() {

    return (
        <div>
            <Card className=''>
                <h1 className=''>Algo deu errado</h1>
                <p className=''>
                    Não foi possivel carregar a página.
                    Por favor, tente novamente mais tarde.
                </p>
                <Link to="/">Voltar para a página inicial</Link>
            </Card>

        </div>
    )

} export { RouteErrorBoundary }