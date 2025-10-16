import { Stagiaire } from "./exo2/exo2";
import { Formations } from "./exo2/forma";
export class Main{
    public static main(): void{
        console.log("Demarrage du programme -Exercice 2");
        const formation=Main.initialiserDonnees();

    }
    private static initialiserDonnees() : Formation{
        const stagiaire1=new Stagiaire("Alice", [15, 18, 20]);
        const stagiaire2=new Stagiaire("Bob", [12, 14, 16]);
        const stagiaire3=new Stagiaire("Charlie", [10, 11, 13]);
        const stagiaires:Stagiaire[]=[stagiaire1,stagiaire2,stagiaire3];
        const formation=new Formations("TypeScript", 90, stagiaires);
        console.log(`Moyenne de la formation ${formation.intitulé}: ${formation.calculermoyenneformation}`);
        console.log(`Stagiaire avec la meilleure moyenne: ${formation.afficherNomMax}`);

        return formation;
    }
}