import { restOfSong } from "./songs"

function main(): void{
    let input: string | null = prompt("Sound:\n>")

    if (!input){
        console.log("You should enter a sound");
    }
    else {
        console.log(musicalLake(input));
    }

}

function musicalLake(sound: string): string{
    let result: string[]| undefined = restOfSong(sound);
    //We convert the result into a string
    return result ? result.join(", ") : ""
}

main();