import { checkSound } from "./sounds"

const songs: string[][] = [
    ["brr", "fiu", "cric-cric", "brrah"],
    ["pep", "birip", "trri-trri", "croac"],
    ["bri-bri", "plop", "cric-cric", "brrah"]
]


export function restOfSong(sound: string): string[] | undefined {
    const validSound: string | undefined = checkSound(sound)

    if(!validSound){
        return undefined
    }

    let indexOfSound: number = 0
    //Loop through each song of the array
    for (let song of songs){
        //Get the index of the valid sound
        indexOfSound = song.indexOf(validSound)
        let fullSong: string[] | undefined = sliceIndexSound(indexOfSound, song)

        //If the variable full song isn't undefined, we return the result array
        if (fullSong) {
            return fullSong;
        }
        
    }

    return undefined

}

function sliceIndexSound(index: number, song: string[]): string[] | undefined{
    //If the song exists in the array, we slice it and then return it
    if (index !== -1){
        return song.slice(index + 1)
    }

    return undefined
}