export class Point{
    constructor(private __abs:number, private _ord:number){
        
    }
    get abs():number {return this.__abs;}
    set abs(value:number){this.__abs=value;}
    get ord():number {return this._ord;}
    set ord(value:number){this._ord=value}

    calculerdistance(p:Point):number {
        return Math.sqrt(Math.pow(this.__abs-p.__abs,2)+Math.pow(this._ord-p._ord,2));

    }

    static distance(x1: number, y1:number, x2:number, y2:number):number{
        return Math.sqrt(Math.pow(x1-x2,2)+Math.pow(y1-y2,2));
    }

    calculerMillieu(p:Point):Point{
        const xm=((this.__abs+p.__abs)/2);
        const ym=((this._ord+p._ord)/2);
        return new Point(xm,ym);

    }
    afficher():string{
        return `($(this).__abs), $(this._ord))`;
    }
}