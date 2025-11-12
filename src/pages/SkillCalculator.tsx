import { useState, useEffect } from "react"

let bufferTimer = 0;

const useTimer = (setter:  React.Dispatch<React.SetStateAction<boolean>>) => {
    const countdown = () => {
        setTimeout(() => {
            bufferTimer-= 1;
            if(bufferTimer > 0) countdown();
            else setter(() => false);
        }, 1000);
    }

    countdown();
}

export default function SkillCalculator() {
    const [skillFactors, setSkillFactors] = useState<number[]>([0, 0, 0, 0]);
    const [flatModifiers, setFlatModifiers] = useState(0);
    const [buffer, setBuffer] = useState(true);
    const [isTimerOn, setIsTimerOn] = useState(false);

    const getPercentage = (num: number, index: number) => {
        if(index < 0) return;
        const result = num * ((index + 1) / 10);
        return result.toFixed(1);
    }

    const getTotal = (arr: number[], flat: number) => {
        const percentageArr = Array.from(arr, (val, ind) => Number(getPercentage(val, ind) ?? 0));
        percentageArr.push(flat);
        return percentageArr.reduce((prev, current) => prev + current).toFixed(1);
    }

    useEffect(() => {
        if(buffer) return;
        setSkillFactors((state) => state.sort((a, b) => a - b));
        setBuffer(() => true);
        setIsTimerOn(() => false);
    }, [buffer]);
    
    const mapSkillFactors = () => {
        return skillFactors.map((num, index) => {
            return (
                <div key={`${index}-factor`} className="row">
                    <p>{(index + 1) * 10}%</p>
                    <input placeholder="0" step={0.5} type="number" value={num < 1 ? "" : num} onChange={(e) => setSkillFactors((state) => {
                        const value = e.target.value;
                        if(Number.isNaN(value)) return state; 
                        const updatedSkillFactors = [...state];
                        updatedSkillFactors[index] = Number(value);
                        bufferTimer = 2;
                        setIsTimerOn(() => true);
                        if(!isTimerOn) useTimer(setBuffer);
                        return updatedSkillFactors;
                    })}/>
                    <p>
                        {Number.isNaN(num) ? `0` : `${getPercentage(num, index)}`}
                    </p>
                </div>
            )
        });
    }

    return (
        <div className="skill_calculator">
            <div className="container" >
                <div className="row">
                    <p>Flat</p>
                    <input placeholder="0" step={0.1} type="number" value={flatModifiers < 1 ? "" : flatModifiers} onChange={(e) => setFlatModifiers(() => Number(e.target.value)) ?? 0} />
                    <p>{flatModifiers}</p>
                </div>
                {mapSkillFactors()}
                <p className="total" >{getTotal(skillFactors, flatModifiers)}</p>
            </div>
        </div>
    )
}