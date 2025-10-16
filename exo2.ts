export class Stagiaire{
    private _nom: string;
    private _notes:number [];
    constructor(_nom:string, _notes:number[]){
        this._nom =_nom;
        this._notes=_notes;
    }
    public get _nom() {
        return this._nom;
    }
    public get _notes(): number[]{
    return this._notes;
    }
    public set _nom(_nom: string){
        this._nom = _nom;
    }
    public set _notes(_notes: number[]){
    this._notes = _notes;
    }

    public calculermoyenne():number{
        if(this._notes.length===0) return 0;
        const somme=this._notes.reduce((acc,note)=>acc+note,0);
        return somme/this._notes.length;
    }

    public trouvermax():number{
        if(this._notes.length===0) return 0;
        return Math.max(...this._notes);
    }

        public trouvermin():number{
        if(this._notes.length===0) return 0;
        return Math.min(...this._notes);
    }


}