input.onButtonPressed(Button.A, function () {
    a = 0
    record.setSampleRate(22000, record.AudioSampleRateScope.Everything)
    record.startRecording(record.BlockingState.Blocking)
})
input.onButtonPressed(Button.AB, function () {
    basic.showString("Made by Morgan!")
    music.play(music.stringPlayable("C5 B A G F E D C ", 120), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    a = 1
    record.playAudio(record.BlockingState.Blocking)
})
let a = 0
basic.showString("SoundRecorder!")
basic.clearScreen()
a = 1
basic.forever(function () {
    if (a == 1) {
        basic.showLeds(`
            . . # . .
            . # . . .
            . # # # #
            . # . . .
            . . # . .
            `)
    }
})
basic.forever(function () {
    if (a == 0) {
        basic.showLeds(`
            . . # . .
            . . . # .
            # # # # .
            . . . # .
            . . # . .
            `)
    }
})
