import { PlayCircleIcon } from "lucide-react";
import { Cycles } from "../Cycles";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";

export function MainForm() {
    return (
        <form className="form" action="">
            <div className="formRow">
                <DefaultInput
                labelText="Task"
                id="meuInput"
                type="text"
                placeholder="Write Something"
                />
            </div>
            
            <div className="formRow">
                <p>Loa nemo, necessitatibus suscipit!</p>
            </div>
            
            <div className=" formRow">
                <Cycles />
            </div>
            
            <div className=" formRow">
                <DefaultButton icon={<PlayCircleIcon />} color="green" />
            </div>
        </form>
    );
}
