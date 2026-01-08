

const availableSounds: string[] = [
    "brr",
    "birip",
    "fiu",
    "plop",
    "pep",
    "cric-cric",
    "tri-tri",
    "bri-bri"
    ]

export function checkSound(sound: string): string | undefined{
    //Format the sound in case it comes with spaces o in an incorrect case
    const formattedSound: string = sound.trim().toLowerCase()

    //Check if the user input sound is on the array
    if(!availableSounds.includes(formattedSound)){
        return undefined
    }

    return formattedSound

}