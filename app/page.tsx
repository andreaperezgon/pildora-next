import Link from "next/link";
import Welcome from "./components/Welcome";
export default function Home () {
    return(
        <main>
            <h1>Funcionara?</h1>
            <Welcome />
            <Link href= "/about"> Ir a la pagina about
            </Link>
        </main>
    );
}