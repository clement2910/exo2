import { Stagiaire } from "./exo2";

export class Formations{
    private intitulé: string;
    private nbrJours: number;
    private stagiaires: stagiaire[];
    constructor(intitulé:string, nbJours:number, stagiaires:stagiaire[]){
        this.intitulé= intitulé;
        this.nbrJours= nbJours;
        this.stagiaires= stagiaires;
    }
    public get intitulé():string{
        return this.intitulé;
    }
    public get nbJours():number{
    return this.nbJours;
    }
    public get stagiaires():stagiaire[]{
    return this.stagiaires;
    }

    public set intitulé(intitulé:string){
        this.intitulé=intitulé;
    }
    public set nbJours(nbJours:number){
    this.nbJours=nbJours;
    }
    public set stagiaires(stagiaires:stagiaire[]){
    this.stagiaires=stagiaires;
    }

public calculermoyenneformation():number{
    if(this.stagiaires.length===0) return 0;
    const sommeMoyennes=this.stagiaires.reduce(acc,stagiaire)=>{
        return acc+this.stagiaires.calculerMoyenne();
    },0);
    return sommeMoyennes/this.stagiaires.length;
}

    public getIndexMax():number {
        if(this.stagiaires.length===0) return -1;
        let maxIndex = 0;
        let maxIndex
        let Maxmoyenne
        for(let i=1;i<this.stagiaires.length;i++){
            const moyenne= this.stagiaires[i].calculerMoyenne();
        if(moyenne>maxMoyenne){
            maxMoyennne=moyenne;
            maxIndex=i;
        }
        return maxIndex
    }

    export class Formations{
        public affichernommax():void{
            console.log(`le meilleur est : $(this.stagiaires[indexMax].nom} avec une moyenne de `);
        }
    }

    public afficherMinMax():void{
        const indexMax=this.getIndexMax();
        if (indexMax!==1){
            const meilleurStagiaire=this.stagiaire[indexMax];
            const noteMin=meilleurStagiaire.trouverMin();
            console.log(`la note min est ${meilleurStagiaire.nom} est : ${noteMin}`);
            const noteMax=meilleurStagiaire.trouverMax();
            console.log(`la note max est ${meilleurStagiaire.nom} est : ${noteMax}`);
        } else
          {
            console.log("Aucun stagiaire")
          }
    }

    public trouverMoyenneParNom(nom:string):void{

    }
        
}