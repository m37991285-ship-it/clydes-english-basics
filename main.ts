namespace SpriteKind {
    export const glitch = SpriteKind.create()
    export const здфнукк = SpriteKind.create()
}
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile0`, function (sprite, location) {
    music.play(music.createSoundEffect(WaveShape.Triangle, 909, 1187, 255, 0, 387, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    tiles.setTileAt(location, assets.tile`myTile30`)
    timer.after(3000, function () {
        music.play(music.createSoundEffect(WaveShape.Square, 47, 108, 247, 0, 338, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        tiles.setTileAt(location, assets.tile`myTile0`)
    })
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile1`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`myTile25`)
    music.play(music.createSoundEffect(WaveShape.Square, 400, 600, 255, 0, 300, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(3000, function () {
        tiles.setTileAt(location, assets.tile`myTile1`)
        music.play(music.createSoundEffect(WaveShape.Noise, 1587, 1, 255, 0, 111, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    })
})
function UpdateChapter2 () {
    if (tasks == 0) {
        game2 = 5
    } else {
    	
    }
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (game2 == -2) {
        if (info.highScore() == 1) {
            game2 = -3
            scene.setBackgroundImage(img`
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccccccccccccccccccc11cccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccccc111ccccccc111111cccccccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccc11111ccccccc111111cccccccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccc11111cccccc1111111cccccccccccc11ccccccccccccccccccccccccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccc1111111ccccc111c111cccccccccccc11cccccccccccccccccccc1111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccc11111111ccc111c11111cccccc1111111cccccccccccccccccccc1111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccc11111111ccc11cc11111cccccc1111111ccccccc111111ccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccc111cc111ccc11c111111cc11c111c1111ccc111c11111111ccccc11cc111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccc1111c111ccc111111c11c111c111ccc11ccc111c111cc1111ccc111c1111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11ccccc111c111ccc111111c11111cc111ccc11ccc111c111ccc111ccc11c11111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc111111c1111111ccc111111c11111ccc11cc111ccc111c111ccc111ccc11c11111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc111111cc111111cccc111ccc1111cccc11cc111ccc111c111ccc111ccc111111111cccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccc1111111ccc11cc111cccc11cc111111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111111cccc11ccccccccc11cc111111111cc11ccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111ccccc11ccccccccc11ccc11111111cc11cc11ccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccc1111111cc11cc11cccc111cccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11ccc111c111ccccccccccccc111cccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11c111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11c111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
                `)
            mySprite3 = sprites.create(img`
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                . . . . . . . . . . . . . . . . 
                `, SpriteKind.Food)
            mySprite3.setPosition(70, 80)
            if (Math.percentChance(33)) {
                animation.runImageAnimation(
                mySprite3,
                [img`
                    ....bbbb................................
                    ...baaaabbbb................bbbb........
                    ..bbaaaaa11bbcc............b5555bbbb....
                    ..b11aaaaa11abcc..........bb55555511bcc.
                    ..b11aaaaaaaaabc..........b5555551115ccc
                    ..caaaaabccccbbf..........b11555555555bc
                    .caaaabbdddcccbf..........c11555bccccbbf
                    cbaabbddddddbcbf.........cc555bbdddcccbf
                    caacbddddddcdbc.........cb55bbddddddbcbf
                    facccddcdddcddc.........c55cbddddddddbc.
                    fbcccdddcdddddf.........f5cccddddddccdc.
                    fbcccffbddbbbdf.........fbcccddccdddddf.
                    ffbbfbddbddddc..........fbcccdddddbbbdf.
                    .ffffddbbdddc...........ffbbcffbdddddc..
                    ....bbbbfbbff............ffffddbbdddbf..
                    .......ffbbbf...............fdddbccfff..
                    `,img`
                    ............................bbbb........
                    ....bbbb...................b5555bbbb....
                    ...baaaabbbb..............bb5555511bbcc.
                    ..bbaaaaa11bbcc...........b11555551155cc
                    ..b11aaaa111accc..........b11555555555bc
                    ..b11aaaaaaaaabc..........c5555555cccbbf
                    ..c11aabbccccbbf.........c55555bbbbcccbf
                    .ccaabbddddbccbf........c5555bbdddddccbf
                    cbaabbdddddddcbf........c55cbddddddcdcc.
                    caabbddddddcddc.........f5cccddcdddcdbc.
                    faacbddcdddcddc.........fbcccdddcdddddf.
                    fbcccdddcdddddf.........fbcccdddddbbbdf.
                    fbcccddffbbbbdf.........ffbbcbdddddddc..
                    ffbbccfbddbddc...........ffffbccddddff..
                    .fffccfddbbdc.............fbddbccffbbff.
                    ......bbbbfc..............fdddb..ffbbbf.
                    `,img`
                    ............................bbbb........
                    ....bbbb...................b5555bbbb....
                    ...baaaabbbb..............bb5555511bbcc.
                    ..bbaaaaaa11bcc...........b1155555115bcc
                    ..baaaaaa111accc..........b11555555555bc
                    ..b11aaaaaaaaabc..........c55555bccccbbf
                    ..c11aaabccccbbf.........c5555bbdddcccbf
                    .ccaaabbdddcccbf........cb55bbddddddbcbf
                    cbaabbddddddbcbf........c55cbddddddcdbc.
                    caacbddddddddbc.........f5cccddcdddcddc.
                    facccddddddccdc.........fbcccdddcdddddf.
                    fbcccddccdddddf.........fbcccffbddbbbdf.
                    fbcccdddddbbbdf.........ffbbfbddbddddc..
                    ffbbcffbdddddc...........ffffddbbdddc...
                    .ffffddbbdddbf..............bbbbfbbff...
                    ....fdddbccfff.................ffbbbf...
                    `,img`
                    ....bbbb................................
                    ...baaaabbbb................bbbb........
                    ..bbaaaaa11bbcc............b5555bbbb....
                    ..b11aaaaa11aacc..........bb5555511bbcc.
                    ..b11aaaaaaaaabc..........b1155551115ccc
                    ..caaaaaaacccbbf..........b11555555555bc
                    .caaaaabbbbcccbf..........c1155bbccccbbf
                    caaaabbdddddccbf.........cc55bbddddbccbf
                    caacbddddddcdcc.........cb55bbdddddddcbf
                    facccddcdddcdbc.........c55bbddddddcddc.
                    fbcccdddcdddddf.........f55cbddcdddcddc.
                    fbcccdddddbbbdf.........fbcccdddcdddddf.
                    ffbbcbdddddddc..........fbcccddffbbbbdf.
                    .ffffbccddddff..........ffbbccfbddbddc..
                    ..fbddbccffbbff..........fffccfddbbdc...
                    ..fdddb..ffbbbf...............bbbbfc....
                    `],
                50,
                true
                )
            } else if (Math.percentChance(1)) {
                animation.runImageAnimation(
                mySprite3,
                [img`
                    ....5555555.....................bbbb....
                    ..55555555555...............bbbb5555b...
                    .5555555588888...5.5.5...ccbb1155555bb..
                    .555555f58888888.1.1.1..cc55115555511b..
                    ...1fff11111....eeeeeee.cb55555555511b..
                    ..11111111111...3333333.fbbccc5555555c..
                    ..1111ff11ff1...ddddddd.fbcccbbbb55555c.
                    ..1111ff11ff1..111111111fbccdddddbb5555c
                    ..1111ff11ff1...1111111..ccdcddcdddbc55c
                    ..1111ff11ff1eeeeeeeeeeeecbdcddcdddccc5f
                    fff1f11111111fffeeeeeeeeefdddddddddcccbf
                    fff11ffff1111fffe.....ee.fddbbbbdddcccbf
                    fff111111111.fffe.....ee..cddbbdddbcbbff
                    ....1111111....ee.....ee..ffddddccbffff.
                    ...fff...fff...ee.....ee.ffbbffccbddbf..
                    ..fffff.fffff..ee.....ee.fbbbff..bdddf..
                    `,img`
                    ....5555555.....................bbbb....
                    ..55555555555...............bbbb5555b...
                    .5555555588888...5.5.5...ccbb1155555bb..
                    .555555f58888888.1.1.1..cc55115555511b..
                    ...1fff11111....eeeeeee.cb55555555511b..
                    ..11111111111...3333333.fbbccc5555555c..
                    ..1111ff11ff1...ddddddd.fbcccbbbb55555c.
                    ..1111ff11ff1..111111111fbccdddddbb5555c
                    ..1111ff11ff1...1111111..ccdcddcdddbc55c
                    ..1111ff11ff1eeeeeeeeeeeecbdcddcdddccc5f
                    fff1f11111111fffeeeeeeeeefdddddddddcccbf
                    fff11ffff1111fffe.....ee.fddbddbdddcccbf
                    fff111111111.fffe.....ee..cddbbdddbcbbff
                    ....1111111....ee.....ee..ffddddccbffff.
                    ...fff...fff...ee.....ee.ffbbffccbddbf..
                    ..fffff.fffff..ee.....ee.fbbbff..bdddf..
                    `],
                50,
                true
                )
            } else if (Math.percentChance(33)) {
                animation.runImageAnimation(
                mySprite3,
                [img`
                    ........bbbb.................8.8.8.8....
                    ....bbbbaaaab...............8.8.8.8.8...
                    .ccbb11aaaaabb.............8.8.8.8.8.8..
                    ccba11aaaaa11b............8.8.8.8.8.8.8.
                    cbaaaaaaaaa11b...........8.8.8888888.8.8
                    fbbccccbaaaaac............8.888888888.8.
                    fbcccdddbbaaaac..........8.8.8888888.8.8
                    fbcbddddddbbaabc..........8.888888888.8.
                    .cbdcddddddbcaac.........8.8.8888888.8.8
                    .cddcdddcddcccaf..........8.888888888.8.
                    .fdddddcdddcccbf.........8.8.8888888.8.8
                    .fdbbbddbffcccbf..........8.8.88888.8.8.
                    ..cddddbddbfbbff...........8.8.8.8.8.8..
                    ...cdddbbddffff.............8.8.8.8.8...
                    ...ffbbfbbbb.................8.8.8.8....
                    ...fbbbff...............................
                    `,img`
                    .............................8.8.8.8....
                    ........bbbb................8.8.8.8.8...
                    ....bbbbaaaab..............8.8.8.8.8.8..
                    .ccbb11aaaaabb............8.8.8.8.8.8.8.
                    ccca111aaaa11b...........8.8.8888888.8.8
                    cbaaaaaaaaa11b............8.888888888.8.
                    fbbccccbbaa11c...........8.8.8888888.8.8
                    fbccbddddbbaacc...........8.888888888.8.
                    fbcdddddddbbaabc.........8.8.8888888.8.8
                    .cddcddddddbbaac..........8.888888888.8.
                    .cddcdddcddbcaaf.........8.8.8888888.8.8
                    .fdddddcdddcccbf..........8.8.88888.8.8.
                    .fdbbbbffddcccbf...........8.8.8.8.8.8..
                    ..cddbddbfccbbff............8.8.8.8.8...
                    ...cdbbddfccfff..............8.8.8.8....
                    ....cfbbbb..............................
                    `,img`
                    ........................................
                    ........bbbb..................8.8.8.....
                    ....bbbbaaaab................8.8.8.8....
                    .ccb11aaaaaabb..............888888888...
                    ccca111aaaaaab.............88888888888..
                    cbaaaaaaaaa11b............8.888888888.8.
                    fbbccccbaaa11c.............88888888888..
                    fbcccdddbbaaacc...........8.888888888.8.
                    fbcbddddddbbaabc...........88888888888..
                    .cbddddddddbcaac..........8.888888888.8.
                    .cdccddddddcccaf...........88888888888..
                    .fdddddccddcccbf............888888888...
                    .fdbbbdddddcccbf.............8.8.8.8....
                    ..cdddddbffcbbff..............8.8.8.....
                    ..fbdddbbddffff.........................
                    ..fffccbdddf............................
                    `,img`
                    ........bbbb............................
                    ....bbbbaaaab.................8.8.8.....
                    .ccbb11aaaaabb...............8.8.8.8....
                    ccaa11aaaaa11b..............888888888...
                    cbaaaaaaaaa11b.............88888888888..
                    fbbcccaaaaaaac............8.888888888.8.
                    fbcccbbbbaaaaac............88888888888..
                    fbccdddddbbaaaac..........8.888888888.8.
                    .ccdcddddddbcaac...........88888888888..
                    .cbdcdddcddcccaf..........8.888888888.8.
                    .fdddddcdddcccbf...........88888888888..
                    .fdbbbdddddcccbf............888888888...
                    ..cdddddddbcbbff.............8.8.8.8....
                    ..ffddddccbffff...............8.8.8.....
                    .ffbbffccbddbf..........................
                    .fbbbff..bdddf..........................
                    `],
                50,
                true
                )
            } else {
                animation.runImageAnimation(
                mySprite3,
                [img`
                    ........................................
                    ............................bbbb........
                    ...........................b5555bbbb....
                    ..........................bb55555511bcc.
                    .....7777777d.............b5555551115ccc
                    .....7777777d.............b11555555555bc
                    .....7777777d.............c11555bccccbbf
                    .....7777777d............cc555bbdddcccbf
                    .....7777777d...........cb55bbddddddbcbf
                    .....7777777d...........c55cbddddddddbc.
                    .....7777777d...........f5cccddddddccdc.
                    .....7777777d...........fbcccddccdddddf.
                    .....7777777d...........fbcccdddddbbbdf.
                    .....7777777d...........ffbbcffbdddddc..
                    .........................ffffddbbdddbf..
                    ............................fdddbccfff..
                    `,img`
                    ............................bbbb........
                    ...........................b5555bbbb....
                    ..........................bb5555511bbcc.
                    ..........................b11555551155cc
                    .....7777777d.............b11555555555bc
                    .....7777777d.............c5555555cccbbf
                    .....7777777d............c55555bbbbcccbf
                    .....7777777d...........c5555bbdddddccbf
                    .....7777777d...........c55cbddddddcdcc.
                    .....7777777d...........f5cccddcdddcdbc.
                    .....7777777d...........fbcccdddcdddddf.
                    .....7777777d...........fbcccdddddbbbdf.
                    .....7777777d...........ffbbcbdddddddc..
                    .....7777777d............ffffbccddddff..
                    ..........................fbddbccffbbff.
                    ..........................fdddb..ffbbbf.
                    `,img`
                    ............................bbbb........
                    ...........................b5555bbbb....
                    ..........................bb5555511bbcc.
                    ..........................b1155555115bcc
                    .....7777777d.............b11555555555bc
                    .....7777777d.............c55555bccccbbf
                    .....7777777d............c5555bbdddcccbf
                    .....7777777d...........cb55bbddddddbcbf
                    .....7777777d...........c55cbddddddcdbc.
                    .....7777777d...........f5cccddcdddcddc.
                    .....7777777d...........fbcccdddcdddddf.
                    .....7777777d...........fbcccffbddbbbdf.
                    .....7777777d...........ffbbfbddbddddc..
                    .....7777777d............ffffddbbdddc...
                    ............................bbbbfbbff...
                    ...............................ffbbbf...
                    `,img`
                    ........................................
                    ............................bbbb........
                    ...........................b5555bbbb....
                    ..........................bb5555511bbcc.
                    .....7777777d.............b1155551115ccc
                    .....7777777d.............b11555555555bc
                    .....7777777d.............c1155bbccccbbf
                    .....7777777d............cc55bbddddbccbf
                    .....7777777d...........cb55bbdddddddcbf
                    .....7777777d...........c55bbddddddcddc.
                    .....7777777d...........f55cbddcdddcddc.
                    .....7777777d...........fbcccdddcdddddf.
                    .....7777777d...........fbcccddffbbbbdf.
                    .....7777777d...........ffbbccfbddbddc..
                    .........................fffccfddbbdc...
                    ..............................bbbbfc....
                    `],
                50,
                true
                )
            }
            timer.after(randint(3000, 10000), function () {
                sprites.destroy(mySprite3)
                startpracticemode()
            })
        }
    } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile11`)) {
        if (ItemInHand2 == 3) {
            ItemInHand2 = 2
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile32`)
        }
    } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile19`)) {
        if (ItemInHand2 == 3) {
            ItemInHand2 = 1
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile33`)
        }
    } else if (game2 == 1) {
        if (ItemInHand2 == 1) {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            controller.moveSprite(itemplayer, 100, 100)
            ItemInHand2 = 0
            timer.after(5000, function () {
                controller.moveSprite(itemplayer, 70, 70)
            })
        } else if (ItemInHand2 == 2) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 0, 50)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 0, -50)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 50, 0)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, -50, 0)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            ItemInHand2 = 0
            music.play(music.createSoundEffect(WaveShape.Square, 3300, 3317, 255, 0, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Triangle, 300, 2113, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        }
    } else if (game2 == 4) {
        if (ItemInHand2 == 1) {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            controller.moveSprite(itemplayer, 100, 100)
            ItemInHand2 = 0
            timer.after(5000, function () {
                controller.moveSprite(itemplayer, 70, 70)
            })
        } else if (ItemInHand2 == 2) {
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 0, 50)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 0, -50)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, 50, 0)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            projectile = sprites.createProjectileFromSprite(img`
                . . . . 8 . 8 . 8 . 8 . . . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                . . . 8 . 8 . 8 . 8 . 8 . . . 
                . . . . 8 . 8 . 8 . 8 . . . . 
                `, itemplayer, -50, 0)
            projectile.setFlag(SpriteFlag.AutoDestroy, false)
            projectile.startEffect(effects.fountain)
            ItemInHand2 = 0
            music.play(music.createSoundEffect(WaveShape.Square, 3300, 3317, 255, 0, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
            music.play(music.createSoundEffect(WaveShape.Triangle, 300, 2113, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
        }
    } else {
    	
    }
})
function UpdateItem () {
    if (ItemInHand == 0) {
        lefthand.setLabel("No Item")
    } else if (ItemInHand == 1) {
        lefthand.setLabel("EnergyBar")
    } else if (ItemInHand == 2) {
        lefthand.setLabel("StarSoda")
    } else if (ItemInHand == 3) {
        lefthand.setLabel("Coin")
    } else {
    	
    }
    if (ItemInHand2 == 0) {
        righthand.setLabel("No Item")
    } else if (ItemInHand2 == 1) {
        righthand.setLabel("EnergyBar")
    } else if (ItemInHand2 == 2) {
        righthand.setLabel("StarSoda")
    } else if (ItemInHand2 == 3) {
        righthand.setLabel("Coin")
    } else {
    	
    }
}
scene.onOverlapTile(SpriteKind.Food, assets.tile`myTile21`, function (sprite, location) {
    corruptedTeacher.setKind(SpriteKind.glitch)
    tiles.setTileAt(tiles.getTileLocation(24, 49), assets.tile`myTile23`)
    tiles.setTileAt(tiles.getTileLocation(25, 49), assets.tile`myTile22`)
    tiles.setTileAt(tiles.getTileLocation(24, 48), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(25, 48), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(24, 0), assets.tile`myTile23`)
    tiles.setTileAt(tiles.getTileLocation(25, 0), assets.tile`myTile22`)
    tiles.setTileAt(tiles.getTileLocation(24, 1), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(25, 1), assets.tile`myTile36`)
    story.spriteSayText(corruptedTeacher, "Player, you just tried to leave", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "you took all the notebooks from school and you made mistakes in all of them", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "What is wrong with you!?", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "I won't let you run away from here", 10, 1, story.TextSpeed.Fast)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile24`, function (sprite, location) {
    if (game2 == 2) {
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(25, 1), assets.tile`myTile36`)) {
            sprites.destroy(mySprite)
            game2 = 3
            sprites.destroy(itemplayer)
            sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
            tiles.setCurrentTilemap(tilemap`level37`)
            scene.setBackgroundImage(img`
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444555444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444455555554444444444444444444444444444555444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444555444455555555544444444444444444444444444555444455544444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444555544455555555544444444444444444444444444555444455544444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444444444444444555544555511555544444444444444555444444445555444455544444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444455544444444555544555511555444444444444444555444444445555444444444444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444455544444444555544555111555444444444444444555444444445554444444444444444444444444444444444444444444444444444445555444445554444455544444455544444
                4444444444444444455544444444555444555115555444444444444444555444444455554444444444444444444444444444444444444444444444444444455555444445554444455544444455544444
                4444444444444444455544444444555444555155555444444444444444555544444455554444444444444444444444444444444445554444444444444444555555444445554444455544444555544444
                4444444444444444455544444444555444555555554444444444444444555544444455544444444444444444444444444444555545554444444444444445555555544445554444455545555555544444
                4444444444444444455554444444555445555555544444444444444444455544555555544444555444445555555444444455555555554444444444444445555555544445554444455545555555554444
                4444444444444444455554444444555445555555544444444444444444455545555555544444555444445555555444444555555555554444444444555455554455544445554444455545555555554444
                4444444444444444445554444445555445554555554444444444444444455545555555444444555444445555555554444555555555554444444444555555554455544445554444455544444455554444
                4444444444444444445554444445555445554455555444444444444444455555555555444444555444445555555554444555111155554444444444555555544455554445554444455544444455554444
                4444444444444444445554444445554445554445555544444444444444455555555555444444555544445555555554444555111155554444444444555555444455554455554444455544444455554444
                4444444444444444445554444445554445555444555544444444444444455555555555444444555544445555445554444555111555554444444444555555444455554455554444455544444455554444
                4444444444444444445554444445554445555444455554444444444444455555555555444444455544445555445554444555111555554444444444555554444445554455544444455544444455544444
                4444444444444444445555444455554444555444455555444444444444455555555555444444555544445554445554444555115555554444444444555544444444444455544444455544444455544444
                4444444444444444445555544555554444555544445555544444444444455555455554444444555544445554445554444555555555555554455554555544444444444455544444555544444455544444
                4444444444444444444555555555544444555544444555544444444444455555455554444444555444455554445554444555555555555555555554555444444444444455544444555544444555544444
                4444444444444444444455555555444444455544444455544444444444445554455554444444555444455554445554444555555544555555555554555444444444444444444444555544444555544444
                4444444444444444444445555554444444444444444444444444444444444444445554444444444444455544445554444455554444444555555444555444444444444444444444444444444555544444
                4444444444444444444444455544444444444444444444444444444444444444444444444444444444444444445554444444444444444444444444555444444444444444444444444444444455544444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444445554444444444444444444444444444444444444444444444444444444444455544444
                4444444444444444444444444444444444777777744444444444444444444444444444477777777777777777777777777777777777777777777774444444444444444444444444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                444444444444444444444444444444444477777777777777777777777777777777777777777777ddd7777777777777777777777777777777777777777777744444444444444444444444444555444444
                44444444444444444444444444444444447777777777777777777777777777777777777777777dddd7777777777777777777777777777777777777777777744444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777dddd777777777777777777777ddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777dddd777777777dddd777777ddddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777ddddd77777dddddddd777ddddddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777ddddd77777dddddddd777dddddd77777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc777777777777777777777777777777777777dddddd7777ddddddddd777dddd7777777777777777777777444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc7777777777777777777777dddddd7777dddd66ddd777ddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc7777777777777777777777dddddd7777dddd66ddd77dddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777dddddddd777ddddddddd77dddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777dddddddd7777dddddddd77ddd777777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777ddd77ddd7777dddddddd7dddd777777777777777777777774444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777dddd77ddd7777ddddddddddddd777777777777777777777744444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777dddd77dddd777ddd6dddddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777ddd77ddddd777dddd66dddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777dddd7dddddd777dddd66dddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777dddd7dddddd7777ddd66dddddd77777ddd77777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777ddd77dddddd7777ddd66dddddddd7ddddd77777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc77dddd77777ddd7777dddd6dddddddddddddd77777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc77dddd77777ddd7777dddddddd7ddddddddd777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777ddd77777ddddddd777ddddd77777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777dddd7777dddddd77777777777777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777dddd77777ddd7777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd7777777ddd777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff77777777777777777777777777777777777dddd777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff7777777777777777777777777777777777dddddd77777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777ddd777ddddddddd777777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddddddddd777777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddd77ddddd77777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddd777dddd77777744444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff7777ddd77777777777777777777ddd777ddd7777ddd77777744444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff7777ddd777777ddd77777777777ddd777777777dddd77777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff77777777ddd777777ddd77777777777ddd77777777ddddd77777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff77777777777777777ddd77777777777ddd77777777dddd777777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff7777777777777777777777777777777ddd777777ddddd7777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff7777777777777777777777777777777ddd777777ddddd7777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff777777777777dddd777777777777777777777777dddd77777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777ddd7777dddd7777dddd7777777777777777ddd777777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777dddddddddddd7dddddd7777777777777777777777777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777ddddddddddddddddddd7777777777777777777777777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff777777dddddddddddddddd777777777ddd777777777777777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff77777777dddd777ddddd77777777777ddd7777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff7777777777777777777777777777777ddd7777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff77777777777777777777777777777777777777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff7777777777777777777777777777777777777777777777777777777444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff777777ccccccc777777777777777777777777777777777777777777444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff7777cccccccccccccccccccccccccccccccccccc777777777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff777ccccccccccccccccccccccccccccccccccccc777777777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff77cccccccccccccccccccccccccccccccccccccc444444777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbcccccccccbbbbbbbbbbbbfffff44cccccccccccccccccccccccccccccccccccccc444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff4444444cccccccccccccc44cccccccccccccccccccc44444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff4444444444cccccc44444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbffffbbbbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                `)
            lefthand.setFlag(SpriteFlag.Invisible, true)
            righthand.setFlag(SpriteFlag.Invisible, true)
            NotebooksLeft.setFlag(SpriteFlag.Invisible, true)
        } else {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 5000, 1, 255, 0, 9999, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            tiles.setTileAt(tiles.getTileLocation(24, 49), assets.tile`myTile23`)
            tiles.setTileAt(tiles.getTileLocation(25, 49), assets.tile`myTile22`)
            tiles.setTileAt(tiles.getTileLocation(24, 48), assets.tile`myTile36`)
            tiles.setTileAt(tiles.getTileLocation(25, 48), assets.tile`myTile36`)
        }
    } else if (game2 == 5) {
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(25, 1), assets.tile`myTile36`)) {
            color.startFade(color.DIY, color.originalPalette, 500)
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 107, 255, 0, 700, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
            controller.moveSprite(itemplayer, 0, 0)
            corruptedTeacher = sprites.create(img`
                . . . . . . . . 5 5 5 5 . . . . 
                . . . . 5 5 5 5 a a a a 5 . . . 
                . c c 5 5 8 8 a a a a a 5 5 . . 
                c c a a 8 8 a a a a a 8 8 5 . . 
                c 5 a a a a a a a a a 8 8 5 . . 
                9 5 5 c c c a a a a a a a c . . 
                9 5 c c c 5 5 5 5 a a a a a c . 
                9 5 c c f f f f f 5 5 a a a a c 
                . c c f a f f f a f f 5 c a a c 
                . c 5 f a a f a a f f c c c a 9 
                . 9 9 f f f f f f f f c c c 5 9 
                . 9 9 a a a f f f f f c c c 5 9 
                . . c f f f f f f f 5 c 5 5 9 9 
                . . f f f f f f c c 5 9 9 9 9 . 
                . 9 f 5 5 9 9 c c 5 f f 5 9 . . 
                . 9 5 5 5 9 9 . . 5 f f f 9 . . 
                `, SpriteKind.Food)
            scene.followPath(corruptedTeacher, scene.aStar(tiles.getTileLocation(1, 1), tiles.getTileLocation(24, 48)), 500)
            itemplayer.setKind(SpriteKind.здфнукк)
        } else {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 5000, 1, 255, 0, 9999, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            tiles.setTileAt(tiles.getTileLocation(24, 49), assets.tile`myTile23`)
            tiles.setTileAt(tiles.getTileLocation(25, 49), assets.tile`myTile22`)
            tiles.setTileAt(tiles.getTileLocation(24, 48), assets.tile`myTile36`)
            tiles.setTileAt(tiles.getTileLocation(25, 48), assets.tile`myTile36`)
        }
    } else {
    	
    }
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (game2 == 1) {
        if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile3`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("Type backwards: koob", 4)
            if (tests == "book") {
                tests = game.askForString("Type backwards: drow", 4)
                if (tests == "word") {
                    tests = game.askForString("Type backwards: wons", 4)
                    if (tests == "snow") {
                        tiles.setTileAt(tiles.getTileLocation(19, 43), assets.tile`transparency16`)
                        tiles.setWallAt(tiles.getTileLocation(19, 43), false)
                    } else {
                        MuchroomStartAngryMoving()
                    }
                } else {
                    MuchroomStartAngryMoving()
                    slowness += -50
                }
            } else {
                MuchroomStartAngryMoving()
                slowness += -50
            }
            tasks += -1
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile4`)) {
            if (game2 == 1) {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
                tests = game.askForString("type backwards: eikooc", 6)
                if (tests == "cookie") {
                    tests = game.askForString("what is the opposite of the word \"hot\"?", 6)
                    if (tests == "cold") {
                        tests = game.askForString("what is the opposite of the word \"7e8389d9gnv\"?", 6)
                        MuchroomStartAngryMoving()
                    } else {
                        MuchroomStartAngryMoving()
                        slowness += -50
                    }
                } else {
                    MuchroomStartAngryMoving()
                }
                slowness += -50
            } else {
            	
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile5`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("type: white keyboard", 14)
            if (tests == "white keyboard") {
                tests = game.askForString("type backwards: gohegdeh", 14)
                if (tests == "hedgehog") {
                    tests = game.askForString("Ty\"\" BBBBAAAcck UUU&&&", 4)
                    MuchroomStartAngryMoving()
                } else {
                    MuchroomStartAngryMoving()
                    slowness += -50
                }
            } else {
                MuchroomStartAngryMoving()
                slowness += -50
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile6`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("type: vegetables", 10)
            if (tests == "vegetables") {
                tests = game.askForString("Type; computer", 10)
                if (tests == "computer") {
                    tests = game.askForString("", 1)
                    MuchroomStartAngryMoving()
                } else {
                    MuchroomStartAngryMoving()
                    slowness += -50
                }
            } else {
                MuchroomStartAngryMoving()
                slowness += -50
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile7`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("Type backwards: moorhcum", 8)
            if (tests == "muchroom") {
                tests = game.askForString("what is the opposite of the word \"slow\"?", 8)
                if (tests == "fast") {
                    tests = game.askForString("ty wywyiyiw", 8)
                    MuchroomStartAngryMoving()
                } else {
                    MuchroomStartAngryMoving()
                    slowness += -50
                }
            } else {
                MuchroomStartAngryMoving()
                slowness += -50
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile8`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("i'm broken, sorry", 4)
            MuchroomStartAngryMoving()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile2`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("Type backwards: elbat", 5)
            if (tests == "table") {
                tests = game.askForString("what is the opposite of the word \"sad\"?", 5)
                if (tests == "happy") {
                    tests = game.askForString("Type backwarrssssssss22", 5)
                    MuchroomStartAngryMoving()
                } else {
                    MuchroomStartAngryMoving()
                    slowness += -50
                }
            } else {
                MuchroomStartAngryMoving()
                slowness += -50
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile12`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 2
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 2
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile13`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 1
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 1
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile26`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 3
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 3
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile19`)) {
            if (ItemInHand == 3) {
                ItemInHand = 1
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile33`)
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile11`)) {
            if (ItemInHand == 3) {
                ItemInHand = 2
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile32`)
            }
        } else {
            if (ItemInHand == 1) {
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                controller.moveSprite(itemplayer, 100, 100)
                ItemInHand = 0
                timer.after(5000, function () {
                    controller.moveSprite(itemplayer, 70, 70)
                })
            } else if (ItemInHand == 2) {
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, 50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, -50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, -50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                ItemInHand = 0
                music.play(music.createSoundEffect(WaveShape.Square, 3300, 3317, 255, 0, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                music.play(music.createSoundEffect(WaveShape.Triangle, 300, 2113, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            } else {
            	
            }
        }
    } else if (game2 == 2) {
        if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile12`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 2
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 2
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile13`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 1
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 1
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile26`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 3
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 3
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile19`)) {
            if (ItemInHand == 3) {
                ItemInHand = 1
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile33`)
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile11`)) {
            if (ItemInHand == 3) {
                ItemInHand = 2
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile32`)
            }
        } else {
            if (ItemInHand == 1) {
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                controller.moveSprite(itemplayer, 100, 100)
                ItemInHand = 0
                timer.after(5000, function () {
                    controller.moveSprite(itemplayer, 70, 70)
                })
            } else if (ItemInHand == 2) {
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, 50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, -50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, -50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                ItemInHand = 0
                music.play(music.createSoundEffect(WaveShape.Square, 3300, 3317, 255, 0, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                music.play(music.createSoundEffect(WaveShape.Triangle, 300, 2113, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            } else {
            	
            }
        }
    } else if (game2 == -2) {
        game2 = -3
        scene.setBackgroundImage(img`
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccccccccccccccccccc11cccccccccccc11cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccccc111ccccccc111111cccccccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccc11111ccccccc111111cccccccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccc11111cccccc1111111cccccccccccc11ccccccccccccccccccccccccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccc1111111ccccc111c111cccccccccccc11cccccccccccccccccccc1111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccc11111111ccc111c11111cccccc1111111cccccccccccccccccccc1111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccc11111111ccc11cc11111cccccc1111111ccccccc111111ccccccc11ccc11ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccc111cc111ccc11c111111cc11c111c1111ccc111c11111111ccccc11cc111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccc1111c111ccc111111c11c111c111ccc11ccc111c111cc1111ccc111c1111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11ccccc111c111ccc111111c11111cc111ccc11ccc111c111ccc111ccc11c11111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc111111c1111111ccc111111c11111ccc11cc111ccc111c111ccc111ccc11c11111111cccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc111111cc111111cccc111ccc1111cccc11cc111ccc111c111ccc111ccc111111111cccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccc11cccccccccccccccccccccccccccccc1111111ccc11cc111cccc11cc111111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111111cccc11ccccccccc11cc111111111cc11ccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111ccccc11ccccccccc11ccc11111111cc11cc11ccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11cccc1111111cc11cc11cccc111cccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11ccc111c111ccccccccccccc111cccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11c111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11c111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc11111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc1111ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            ccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc111cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc
            `)
        mySprite3 = sprites.create(img`
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            . . . . . . . . . . . . . . . . 
            `, SpriteKind.Food)
        mySprite3.setPosition(70, 80)
        if (Math.percentChance(33)) {
            animation.runImageAnimation(
            mySprite3,
            [img`
                ....bbbb................................
                ...baaaabbbb................bbbb........
                ..bbaaaaa11bbcc............b5555bbbb....
                ..b11aaaaa11abcc..........bb55555511bcc.
                ..b11aaaaaaaaabc..........b5555551115ccc
                ..caaaaabccccbbf..........b11555555555bc
                .caaaabbdddcccbf..........c11555bccccbbf
                cbaabbddddddbcbf.........cc555bbdddcccbf
                caacbddddddcdbc.........cb55bbddddddbcbf
                facccddcdddcddc.........c55cbddddddddbc.
                fbcccdddcdddddf.........f5cccddddddccdc.
                fbcccffbddbbbdf.........fbcccddccdddddf.
                ffbbfbddbddddc..........fbcccdddddbbbdf.
                .ffffddbbdddc...........ffbbcffbdddddc..
                ....bbbbfbbff............ffffddbbdddbf..
                .......ffbbbf...............fdddbccfff..
                `,img`
                ............................bbbb........
                ....bbbb...................b5555bbbb....
                ...baaaabbbb..............bb5555511bbcc.
                ..bbaaaaa11bbcc...........b11555551155cc
                ..b11aaaa111accc..........b11555555555bc
                ..b11aaaaaaaaabc..........c5555555cccbbf
                ..c11aabbccccbbf.........c55555bbbbcccbf
                .ccaabbddddbccbf........c5555bbdddddccbf
                cbaabbdddddddcbf........c55cbddddddcdcc.
                caabbddddddcddc.........f5cccddcdddcdbc.
                faacbddcdddcddc.........fbcccdddcdddddf.
                fbcccdddcdddddf.........fbcccdddddbbbdf.
                fbcccddffbbbbdf.........ffbbcbdddddddc..
                ffbbccfbddbddc...........ffffbccddddff..
                .fffccfddbbdc.............fbddbccffbbff.
                ......bbbbfc..............fdddb..ffbbbf.
                `,img`
                ............................bbbb........
                ....bbbb...................b5555bbbb....
                ...baaaabbbb..............bb5555511bbcc.
                ..bbaaaaaa11bcc...........b1155555115bcc
                ..baaaaaa111accc..........b11555555555bc
                ..b11aaaaaaaaabc..........c55555bccccbbf
                ..c11aaabccccbbf.........c5555bbdddcccbf
                .ccaaabbdddcccbf........cb55bbddddddbcbf
                cbaabbddddddbcbf........c55cbddddddcdbc.
                caacbddddddddbc.........f5cccddcdddcddc.
                facccddddddccdc.........fbcccdddcdddddf.
                fbcccddccdddddf.........fbcccffbddbbbdf.
                fbcccdddddbbbdf.........ffbbfbddbddddc..
                ffbbcffbdddddc...........ffffddbbdddc...
                .ffffddbbdddbf..............bbbbfbbff...
                ....fdddbccfff.................ffbbbf...
                `,img`
                ....bbbb................................
                ...baaaabbbb................bbbb........
                ..bbaaaaa11bbcc............b5555bbbb....
                ..b11aaaaa11aacc..........bb5555511bbcc.
                ..b11aaaaaaaaabc..........b1155551115ccc
                ..caaaaaaacccbbf..........b11555555555bc
                .caaaaabbbbcccbf..........c1155bbccccbbf
                caaaabbdddddccbf.........cc55bbddddbccbf
                caacbddddddcdcc.........cb55bbdddddddcbf
                facccddcdddcdbc.........c55bbddddddcddc.
                fbcccdddcdddddf.........f55cbddcdddcddc.
                fbcccdddddbbbdf.........fbcccdddcdddddf.
                ffbbcbdddddddc..........fbcccddffbbbbdf.
                .ffffbccddddff..........ffbbccfbddbddc..
                ..fbddbccffbbff..........fffccfddbbdc...
                ..fdddb..ffbbbf...............bbbbfc....
                `],
            50,
            true
            )
        } else if (Math.percentChance(1)) {
            animation.runImageAnimation(
            mySprite3,
            [img`
                ....5555555.....................bbbb....
                ..55555555555...............bbbb5555b...
                .5555555588888...5.5.5...ccbb1155555bb..
                .555555f58888888.1.1.1..cc55115555511b..
                ...1fff11111....eeeeeee.cb55555555511b..
                ..11111111111...3333333.fbbccc5555555c..
                ..1111ff11ff1...ddddddd.fbcccbbbb55555c.
                ..1111ff11ff1..111111111fbccdddddbb5555c
                ..1111ff11ff1...1111111..ccdcddcdddbc55c
                ..1111ff11ff1eeeeeeeeeeeecbdcddcdddccc5f
                fff1f11111111fffeeeeeeeeefdddddddddcccbf
                fff11ffff1111fffe.....ee.fddbbbbdddcccbf
                fff111111111.fffe.....ee..cddbbdddbcbbff
                ....1111111....ee.....ee..ffddddccbffff.
                ...fff...fff...ee.....ee.ffbbffccbddbf..
                ..fffff.fffff..ee.....ee.fbbbff..bdddf..
                `,img`
                ....5555555.....................bbbb....
                ..55555555555...............bbbb5555b...
                .5555555588888...5.5.5...ccbb1155555bb..
                .555555f58888888.1.1.1..cc55115555511b..
                ...1fff11111....eeeeeee.cb55555555511b..
                ..11111111111...3333333.fbbccc5555555c..
                ..1111ff11ff1...ddddddd.fbcccbbbb55555c.
                ..1111ff11ff1..111111111fbccdddddbb5555c
                ..1111ff11ff1...1111111..ccdcddcdddbc55c
                ..1111ff11ff1eeeeeeeeeeeecbdcddcdddccc5f
                fff1f11111111fffeeeeeeeeefdddddddddcccbf
                fff11ffff1111fffe.....ee.fddbddbdddcccbf
                fff111111111.fffe.....ee..cddbbdddbcbbff
                ....1111111....ee.....ee..ffddddccbffff.
                ...fff...fff...ee.....ee.ffbbffccbddbf..
                ..fffff.fffff..ee.....ee.fbbbff..bdddf..
                `],
            50,
            true
            )
        } else if (Math.percentChance(33)) {
            animation.runImageAnimation(
            mySprite3,
            [img`
                ........bbbb.................8.8.8.8....
                ....bbbbaaaab...............8.8.8.8.8...
                .ccbb11aaaaabb.............8.8.8.8.8.8..
                ccba11aaaaa11b............8.8.8.8.8.8.8.
                cbaaaaaaaaa11b...........8.8.8888888.8.8
                fbbccccbaaaaac............8.888888888.8.
                fbcccdddbbaaaac..........8.8.8888888.8.8
                fbcbddddddbbaabc..........8.888888888.8.
                .cbdcddddddbcaac.........8.8.8888888.8.8
                .cddcdddcddcccaf..........8.888888888.8.
                .fdddddcdddcccbf.........8.8.8888888.8.8
                .fdbbbddbffcccbf..........8.8.88888.8.8.
                ..cddddbddbfbbff...........8.8.8.8.8.8..
                ...cdddbbddffff.............8.8.8.8.8...
                ...ffbbfbbbb.................8.8.8.8....
                ...fbbbff...............................
                `,img`
                .............................8.8.8.8....
                ........bbbb................8.8.8.8.8...
                ....bbbbaaaab..............8.8.8.8.8.8..
                .ccbb11aaaaabb............8.8.8.8.8.8.8.
                ccca111aaaa11b...........8.8.8888888.8.8
                cbaaaaaaaaa11b............8.888888888.8.
                fbbccccbbaa11c...........8.8.8888888.8.8
                fbccbddddbbaacc...........8.888888888.8.
                fbcdddddddbbaabc.........8.8.8888888.8.8
                .cddcddddddbbaac..........8.888888888.8.
                .cddcdddcddbcaaf.........8.8.8888888.8.8
                .fdddddcdddcccbf..........8.8.88888.8.8.
                .fdbbbbffddcccbf...........8.8.8.8.8.8..
                ..cddbddbfccbbff............8.8.8.8.8...
                ...cdbbddfccfff..............8.8.8.8....
                ....cfbbbb..............................
                `,img`
                ........................................
                ........bbbb..................8.8.8.....
                ....bbbbaaaab................8.8.8.8....
                .ccb11aaaaaabb..............888888888...
                ccca111aaaaaab.............88888888888..
                cbaaaaaaaaa11b............8.888888888.8.
                fbbccccbaaa11c.............88888888888..
                fbcccdddbbaaacc...........8.888888888.8.
                fbcbddddddbbaabc...........88888888888..
                .cbddddddddbcaac..........8.888888888.8.
                .cdccddddddcccaf...........88888888888..
                .fdddddccddcccbf............888888888...
                .fdbbbdddddcccbf.............8.8.8.8....
                ..cdddddbffcbbff..............8.8.8.....
                ..fbdddbbddffff.........................
                ..fffccbdddf............................
                `,img`
                ........bbbb............................
                ....bbbbaaaab.................8.8.8.....
                .ccbb11aaaaabb...............8.8.8.8....
                ccaa11aaaaa11b..............888888888...
                cbaaaaaaaaa11b.............88888888888..
                fbbcccaaaaaaac............8.888888888.8.
                fbcccbbbbaaaaac............88888888888..
                fbccdddddbbaaaac..........8.888888888.8.
                .ccdcddddddbcaac...........88888888888..
                .cbdcdddcddcccaf..........8.888888888.8.
                .fdddddcdddcccbf...........88888888888..
                .fdbbbdddddcccbf............888888888...
                ..cdddddddbcbbff.............8.8.8.8....
                ..ffddddccbffff...............8.8.8.....
                .ffbbffccbddbf..........................
                .fbbbff..bdddf..........................
                `],
            50,
            true
            )
        } else {
            animation.runImageAnimation(
            mySprite3,
            [img`
                ........................................
                ............................bbbb........
                ...........................b5555bbbb....
                ..........................bb55555511bcc.
                .....7777777d.............b5555551115ccc
                .....7777777d.............b11555555555bc
                .....7777777d.............c11555bccccbbf
                .....7777777d............cc555bbdddcccbf
                .....7777777d...........cb55bbddddddbcbf
                .....7777777d...........c55cbddddddddbc.
                .....7777777d...........f5cccddddddccdc.
                .....7777777d...........fbcccddccdddddf.
                .....7777777d...........fbcccdddddbbbdf.
                .....7777777d...........ffbbcffbdddddc..
                .........................ffffddbbdddbf..
                ............................fdddbccfff..
                `,img`
                ............................bbbb........
                ...........................b5555bbbb....
                ..........................bb5555511bbcc.
                ..........................b11555551155cc
                .....7777777d.............b11555555555bc
                .....7777777d.............c5555555cccbbf
                .....7777777d............c55555bbbbcccbf
                .....7777777d...........c5555bbdddddccbf
                .....7777777d...........c55cbddddddcdcc.
                .....7777777d...........f5cccddcdddcdbc.
                .....7777777d...........fbcccdddcdddddf.
                .....7777777d...........fbcccdddddbbbdf.
                .....7777777d...........ffbbcbdddddddc..
                .....7777777d............ffffbccddddff..
                ..........................fbddbccffbbff.
                ..........................fdddb..ffbbbf.
                `,img`
                ............................bbbb........
                ...........................b5555bbbb....
                ..........................bb5555511bbcc.
                ..........................b1155555115bcc
                .....7777777d.............b11555555555bc
                .....7777777d.............c55555bccccbbf
                .....7777777d............c5555bbdddcccbf
                .....7777777d...........cb55bbddddddbcbf
                .....7777777d...........c55cbddddddcdbc.
                .....7777777d...........f5cccddcdddcddc.
                .....7777777d...........fbcccdddcdddddf.
                .....7777777d...........fbcccffbddbbbdf.
                .....7777777d...........ffbbfbddbddddc..
                .....7777777d............ffffddbbdddc...
                ............................bbbbfbbff...
                ...............................ffbbbf...
                `,img`
                ........................................
                ............................bbbb........
                ...........................b5555bbbb....
                ..........................bb5555511bbcc.
                .....7777777d.............b1155551115ccc
                .....7777777d.............b11555555555bc
                .....7777777d.............c1155bbccccbbf
                .....7777777d............cc55bbddddbccbf
                .....7777777d...........cb55bbdddddddcbf
                .....7777777d...........c55bbddddddcddc.
                .....7777777d...........f55cbddcdddcddc.
                .....7777777d...........fbcccdddcdddddf.
                .....7777777d...........fbcccddffbbbbdf.
                .....7777777d...........ffbbccfbddbddc..
                .........................fffccfddbbdc...
                ..............................bbbbfc....
                `],
            50,
            true
            )
        }
        timer.after(randint(3000, 10000), function () {
            sprites.destroy(mySprite3)
            StartStoryMode()
        })
    } else if (game2 == -1) {
        if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile3`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("Type backwards: koob", 4)
            if (tests == "book") {
                tests = game.askForString("Type backwards: drow", 4)
                if (tests == "word") {
                    tests = game.askForString("Type backwards: wons", 4)
                    if (tests == "snow") {
                        tiles.setTileAt(tiles.getTileLocation(19, 43), assets.tile`transparency16`)
                        tiles.setWallAt(tiles.getTileLocation(19, 43), false)
                    } else {
                        MuchroomStartAngryMoving()
                    }
                } else {
                    MuchroomStartAngryMoving()
                }
            } else {
                MuchroomStartAngryMoving()
            }
            tasks += -1
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile2`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("Type backwards: elbat", 5)
            if (tests == "table") {
                tests = game.askForString("whats opposition of the word \"sad\"?", 5)
                if (tests == "happy") {
                    tests = game.askForString("Type backwarrssssssss22", 5)
                    MuchroomStartAngryMoving()
                } else {
                    MuchroomStartAngryMoving()
                }
            } else {
                MuchroomStartAngryMoving()
            }
        } else {
        	
        }
    } else if (game2 == 4) {
        if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile3`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("test_word1", 4)
            tests = game.askForString("test_word2", 4)
            tests = game.askForString("test_word3", 4)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile4`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("4 symbol", 4)
            tests = game.askForString("5 symbol", 5)
            tests = game.askForString("6 symbol", 6)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile5`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("string", 1)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile6`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("qwertyuiopasdfghjklzxcvbnm 1234567890 QWERTYUIOPASDFGHJKLZXCVBNM !@#$%^&*()", 1)
            tests = game.askForString("!\"№;%:?*()_+-={}[]:\";'<>?,./", 1)
            tests = game.askForString("~`", 1)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile7`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("set \"tests\" ask for string \" \" and max length 8", 8)
            tests = game.askForString("set \"tests\" ask for string \" \" and max length 8", 8)
            tests = game.askForString("set \"tests\" ask for string \" \" and max length 8", 8)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile8`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("", 4)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile2`)) {
            tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile36`)
            tests = game.askForString("possible qestion", 5)
            tests = game.askForString("possible qestion", 5)
            tests = game.askForString("inpossible qestion", 5)
            tasks += -1
            UpdateChapter2()
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile12`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 2
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 2
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile13`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 1
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 1
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile26`)) {
            if (ItemInHand != 0) {
                if (ItemInHand2 == 0) {
                    tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                    tiles.setWallAt(itemplayer.tilemapLocation(), true)
                    ItemInHand2 = 3
                }
            } else {
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile10`)
                tiles.setWallAt(itemplayer.tilemapLocation(), true)
                ItemInHand = 3
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile19`)) {
            if (ItemInHand == 3) {
                ItemInHand = 1
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile33`)
            }
        } else if (itemplayer.tileKindAt(TileDirection.Center, assets.tile`myTile11`)) {
            if (ItemInHand == 3) {
                ItemInHand = 2
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 1712, 255, 255, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                tiles.setTileAt(itemplayer.tilemapLocation(), assets.tile`myTile32`)
            }
        } else {
            if (ItemInHand == 1) {
                music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 0, 300, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                controller.moveSprite(itemplayer, 100, 100)
                ItemInHand = 0
                timer.after(5000, function () {
                    controller.moveSprite(itemplayer, 70, 70)
                })
            } else if (ItemInHand == 2) {
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, 50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 0, -50)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, 50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                projectile = sprites.createProjectileFromSprite(img`
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 8 8 8 8 8 8 8 8 . 8 . 
                    8 . 8 . 8 8 8 8 8 8 8 . 8 . 8 
                    . 8 . 8 . 8 . 8 . 8 . 8 . 8 . 
                    . . 8 . 8 . 8 . 8 . 8 . 8 . . 
                    . . . 8 . 8 . 8 . 8 . 8 . . . 
                    . . . . 8 . 8 . 8 . 8 . . . . 
                    `, itemplayer, -50, 0)
                projectile.setFlag(SpriteFlag.AutoDestroy, false)
                projectile.startEffect(effects.fountain)
                ItemInHand = 0
                music.play(music.createSoundEffect(WaveShape.Square, 3300, 3317, 255, 0, 500, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
                music.play(music.createSoundEffect(WaveShape.Triangle, 300, 2113, 255, 0, 1000, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            } else {
            	
            }
        }
    } else {
    	
    }
})
scene.onOverlapTile(SpriteKind.Enemy, assets.tile`myTile9`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`myTile31`)
    music.play(music.createSoundEffect(WaveShape.Square, 400, 600, 255, 0, 300, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(3000, function () {
        tiles.setTileAt(location, assets.tile`myTile9`)
        music.play(music.createSoundEffect(WaveShape.Noise, 1587, 1, 255, 0, 111, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    })
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    if (ItemInHand == 2) {
    	
    } else {
    	
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile9`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`myTile31`)
    music.play(music.createSoundEffect(WaveShape.Square, 400, 600, 255, 0, 300, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(3000, function () {
        tiles.setTileAt(location, assets.tile`myTile9`)
        music.play(music.createSoundEffect(WaveShape.Noise, 1587, 1, 255, 0, 111, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    })
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Projectile, function (sprite, otherSprite) {
    teachercringe = 1
    timer.after(3000, function () {
        teachercringe = 0
    })
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile21`, function (sprite, location) {
    if (game2 == 2) {
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(24, 48), assets.tile`myTile36`)) {
            lefthand.setFlag(SpriteFlag.Invisible, true)
            righthand.setFlag(SpriteFlag.Invisible, true)
            NotebooksLeft.setFlag(SpriteFlag.Invisible, true)
            sprites.destroy(mySprite)
            game2 = 3
            sprites.destroy(itemplayer)
            sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
            tiles.setCurrentTilemap(tilemap`level37`)
            scene.setBackgroundImage(img`
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444555444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444455555554444444444444444444444444444555444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444555444455555555544444444444444444444444444555444455544444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444555544455555555544444444444444444444444444555444455544444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444444444444444555544555511555544444444444444555444444445555444455544444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444455544444444555544555511555444444444444444555444444445555444444444444444444444444444444444444444444444444444444444444445554444444444444444444444
                4444444444444444455544444444555544555111555444444444444444555444444445554444444444444444444444444444444444444444444444444444445555444445554444455544444455544444
                4444444444444444455544444444555444555115555444444444444444555444444455554444444444444444444444444444444444444444444444444444455555444445554444455544444455544444
                4444444444444444455544444444555444555155555444444444444444555544444455554444444444444444444444444444444445554444444444444444555555444445554444455544444555544444
                4444444444444444455544444444555444555555554444444444444444555544444455544444444444444444444444444444555545554444444444444445555555544445554444455545555555544444
                4444444444444444455554444444555445555555544444444444444444455544555555544444555444445555555444444455555555554444444444444445555555544445554444455545555555554444
                4444444444444444455554444444555445555555544444444444444444455545555555544444555444445555555444444555555555554444444444555455554455544445554444455545555555554444
                4444444444444444445554444445555445554555554444444444444444455545555555444444555444445555555554444555555555554444444444555555554455544445554444455544444455554444
                4444444444444444445554444445555445554455555444444444444444455555555555444444555444445555555554444555111155554444444444555555544455554445554444455544444455554444
                4444444444444444445554444445554445554445555544444444444444455555555555444444555544445555555554444555111155554444444444555555444455554455554444455544444455554444
                4444444444444444445554444445554445555444555544444444444444455555555555444444555544445555445554444555111555554444444444555555444455554455554444455544444455554444
                4444444444444444445554444445554445555444455554444444444444455555555555444444455544445555445554444555111555554444444444555554444445554455544444455544444455544444
                4444444444444444445555444455554444555444455555444444444444455555555555444444555544445554445554444555115555554444444444555544444444444455544444455544444455544444
                4444444444444444445555544555554444555544445555544444444444455555455554444444555544445554445554444555555555555554455554555544444444444455544444555544444455544444
                4444444444444444444555555555544444555544444555544444444444455555455554444444555444455554445554444555555555555555555554555444444444444455544444555544444555544444
                4444444444444444444455555555444444455544444455544444444444445554455554444444555444455554445554444555555544555555555554555444444444444444444444555544444555544444
                4444444444444444444445555554444444444444444444444444444444444444445554444444444444455544445554444455554444444555555444555444444444444444444444444444444555544444
                4444444444444444444444455544444444444444444444444444444444444444444444444444444444444444445554444444444444444444444444555444444444444444444444444444444455544444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444445554444444444444444444444444444444444444444444444444444444444455544444
                4444444444444444444444444444444444777777744444444444444444444444444444477777777777777777777777777777777777777777777774444444444444444444444444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444444444444455544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444455544444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444455544444555544444
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                4444444444444444444444444444444444777777777777777777777777777777777777777777777777777777777777777777777777777777777777777777744444444444444444444455555555555554
                444444444444444444444444444444444477777777777777777777777777777777777777777777ddd7777777777777777777777777777777777777777777744444444444444444444444444555444444
                44444444444444444444444444444444447777777777777777777777777777777777777777777dddd7777777777777777777777777777777777777777777744444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777dddd777777777777777777777ddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777dddd777777777dddd777777ddddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777ddddd77777dddddddd777ddddddd7777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc7777777777777777777777777777777777777ddddd77777dddddddd777dddddd77777777777777777777444444444444444444444444444444444444
                44444444444444444444444444cccccccccccccc777777777777777777777777777777777777dddddd7777ddddddddd777dddd7777777777777777777777444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc7777777777777777777777dddddd7777dddd66ddd777ddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc7777777777777777777777dddddd7777dddd66ddd77dddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777dddddddd777ddddddddd77dddd77777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777dddddddd7777dddddddd77ddd777777777777777777777774444444444444444444444444444444444444
                4444444444444444444444cccccccccccccccccccccccccccccccc777777777777777777777ddd77ddd7777dddddddd7dddd777777777777777777777774444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777dddd77ddd7777ddddddddddddd777777777777777777777744444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777dddd77dddd777ddd6dddddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccdddddddcccccccccccccccc77777777ddd77ddddd777dddd66dddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777dddd7dddddd777dddd66dddddd7777777777777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777dddd7dddddd7777ddd66dddddd77777ddd77777777777777744444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc777ddd77dddddd7777ddd66dddddddd7ddddd77777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc77dddd77777ddd7777dddd6dddddddddddddd77777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccdddddddcccccccccccccccc77dddd77777ddd7777dddddddd7ddddddddd777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777ddd77777ddddddd777ddddd77777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777dddd7777dddddd77777777777777777777777777444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd777777dddd77777ddd7777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc77ddd7777777ddd777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444cccdddddddccccccccccccccccccccccccccccccccbbbbbcccc777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                4444444444444444444ccccccccccccccccccccccccccccffffffffffbbbbbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777777777777777777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff77777777777777777777777777777777777dddd777777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff7777777777777777777777777777777777dddddd77777777774444444444444444444444444444444444444444
                444444444444444cccccccccccccccccccccbbbbbbbbbbbbbbfffffffffffbbbbbffff777777777777777777777777777ddd777ddddddddd777777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddddddddd777777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddd77ddddd77777774444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff777777777777777777777777777ddd777ddd777dddd77777744444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff7777ddd77777777777777777777ddd777ddd7777ddd77777744444444444444444444444444444444444444444
                444444444444cccccccccccccccccbbbbbbbbbbbbbbbbbbbbbbbbbfffffffbbbbbffff7777ddd777777ddd77777777777ddd777777777dddd77777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff77777777ddd777777ddd77777777777ddd77777777ddddd77777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff77777777777777777ddd77777777777ddd77777777dddd777777744444444444444444444444444444444444444444
                444444444444ccccccccccffffbbbbbbbbbbfffffbbbbbbffffbbbbbbfffffffff7777777777777777777777777777777ddd777777ddddd7777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff7777777777777777777777777777777ddd777777ddddd7777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff777777777777dddd777777777777777777777777dddd77777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777ddd7777dddd7777dddd7777777777777777ddd777777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777dddddddddddd7dddddd7777777777777777777777777777744444444444444444444444444444444444444444
                444444444444fffccccffffffffffbbbbbbbfffffbbbbbbffffbbbbbbbbbbfffff77777ddddddddddddddddddd7777777777777777777777777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff777777dddddddddddddddd777777777ddd777777777777777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff77777777dddd777ddddd77777777777ddd7777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff7777777777777777777777777777777ddd7777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff77777777777777777777777777777777777777777ddd77777777774444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbfffff7777777777777777777777777777777777777777777777777777777444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff777777ccccccc777777777777777777777777777777777777777777444444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff7777cccccccccccccccccccccccccccccccccccc777777777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff777ccccccccccccccccccccccccccccccccccccc777777777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbccbbbbbbbbbcccbbbbbbbbbfffff77cccccccccccccccccccccccccccccccccccccc444444777777777744444444444444444444444444444444444444
                444444444444fffbbbbffffffffffbbbbbbbbbbbcccccccccbbbbbbbbbbbbfffff44cccccccccccccccccccccccccccccccccccccc444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff4444444cccccccccccccc44cccccccccccccccccccc44444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff4444444444cccccc44444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444fffffffbbbbbbbfffbbbbbbbbbbbcccccccccbbbbbbbbffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbffffbbbbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                444444444444444ffffffffffffffbbbbfffffffbbbbbbbbbbbbbbfffffff444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbbffffffffffffffbbbbbbbfffffffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444fffbbbbbbbbbbbbbb4444444fffffffbbbbbbbbbbbfffff4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                4444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444444
                `)
        } else {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 5000, 1, 255, 0, 9999, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            tiles.setTileAt(tiles.getTileLocation(24, 0), assets.tile`myTile23`)
            tiles.setTileAt(tiles.getTileLocation(25, 0), assets.tile`myTile22`)
            tiles.setTileAt(tiles.getTileLocation(24, 1), assets.tile`myTile36`)
            tiles.setTileAt(tiles.getTileLocation(25, 1), assets.tile`myTile36`)
        }
    } else if (game2 == 5) {
        if (tiles.tileAtLocationEquals(tiles.getTileLocation(24, 48), assets.tile`myTile36`)) {
            color.startFade(color.DIY, color.originalPalette, 500)
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 107, 255, 0, 700, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
            controller.moveSprite(itemplayer, 0, 0)
            corruptedTeacher = sprites.create(img`
                . . . . . . . . 5 5 5 5 . . . . 
                . . . . 5 5 5 5 a a a a 5 . . . 
                . c c 5 5 8 8 a a a a a 5 5 . . 
                c c a a 8 8 a a a a a 8 8 5 . . 
                c 5 a a a a a a a a a 8 8 5 . . 
                9 5 5 c c c a a a a a a a c . . 
                9 5 c c c 5 5 5 5 a a a a a c . 
                9 5 c c f f f f f 5 5 a a a a c 
                . c c f a f f f a f f 5 c a a c 
                . c 5 f a a f a a f f c c c a 9 
                . 9 9 f f f f f f f f c c c 5 9 
                . 9 9 a a a f f f f f c c c 5 9 
                . . c f f f f f f f 5 c 5 5 9 9 
                . . f f f f f f c c 5 9 9 9 9 . 
                . 9 f 5 5 9 9 c c 5 f f 5 9 . . 
                . 9 5 5 5 9 9 . . 5 f f f 9 . . 
                `, SpriteKind.Food)
            scene.followPath(corruptedTeacher, scene.aStar(tiles.getTileLocation(1, 1), tiles.getTileLocation(24, 1)), 500)
            itemplayer.setKind(SpriteKind.здфнукк)
        } else {
            music.play(music.createSoundEffect(WaveShape.Sawtooth, 5000, 1, 255, 0, 9999, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
            tiles.setTileAt(tiles.getTileLocation(24, 0), assets.tile`myTile23`)
            tiles.setTileAt(tiles.getTileLocation(25, 0), assets.tile`myTile22`)
            tiles.setTileAt(tiles.getTileLocation(24, 1), assets.tile`myTile36`)
            tiles.setTileAt(tiles.getTileLocation(25, 1), assets.tile`myTile36`)
        }
    } else {
    	
    }
})
function startpracticemode () {
    tiles.setCurrentTilemap(tilemap`level44`)
    itemplayer = sprites.create(img`
        . . . . . . . . b b b b . . . . 
        . . . . b b b b 5 5 5 5 b . . . 
        . c c b b 1 1 5 5 5 5 5 b b . . 
        c c 5 5 1 1 5 5 5 5 5 1 1 b . . 
        c b 5 5 5 5 5 5 5 5 5 1 1 b . . 
        f b b c c c 5 5 5 5 5 5 5 c . . 
        f b c c c b b b b 5 5 5 5 5 c . 
        f b c c d d d d d b b 5 5 5 5 . 
        . c c d c d d d d d d b c 5 5 . 
        . c b d c d d d c d d c c c 5 . 
        . f d d d d d c d d d c c c b . 
        . f d b b b d d d d d c c c b . 
        . . c d d d d d d d b c b b f . 
        . . f f d d d d c c b f f f f . 
        . f f b b f f c c b d d b f . . 
        . f b b b f f . . b d d d f . . 
        `, SpriteKind.Player)
    tiles.placeOnTile(itemplayer, tiles.getTileLocation(24, 48))
    scene.cameraFollowSprite(itemplayer)
    controller.moveSprite(itemplayer, 70, 70)
    tasks = 7
    game2 = 4
    lefthand = statusbars.create(0, 4, StatusBarKind.Health)
    lefthand.setLabel("A")
    ItemInHand = 0
    lefthand.setPosition(10, 115)
    righthand = statusbars.create(0, 4, StatusBarKind.Health)
    ItemInHand2 = 0
    righthand.setLabel("B")
    righthand.setPosition(10, 105)
    NotebooksLeft = statusbars.create(0, 4, StatusBarKind.Health)
    NotebooksLeft.setLabel("Notebooks left:" + tasks)
    tasks = 7
    NotebooksLeft.setPosition(50, 10)
    NotebooksLeft.setFlag(SpriteFlag.Invisible, false)
}
scene.onOverlapTile(SpriteKind.Enemy, assets.tile`myTile0`, function (sprite, location) {
    music.play(music.createSoundEffect(WaveShape.Triangle, 909, 1187, 255, 0, 387, SoundExpressionEffect.Vibrato, InterpolationCurve.Logarithmic), music.PlaybackMode.InBackground)
    tiles.setTileAt(location, assets.tile`myTile30`)
    timer.after(3000, function () {
        music.play(music.createSoundEffect(WaveShape.Square, 47, 108, 247, 0, 338, SoundExpressionEffect.Vibrato, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
        tiles.setTileAt(location, assets.tile`myTile0`)
    })
})
sprites.onOverlap(SpriteKind.Enemy, SpriteKind.Player, function (sprite, otherSprite) {
    controller.moveSprite(itemplayer, 0, 0)
    if (Math.percentChance(20)) {
        music.play(music.createSoundEffect(WaveShape.Square, 5000, 5000, 255, 255, 1500, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        game.reset()
    } else if (Math.percentChance(20)) {
        music.play(music.createSoundEffect(WaveShape.Noise, 2336, 3718, 255, 255, 1500, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
        game.reset()
    } else if (Math.percentChance(20)) {
        music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 107, 126, 255, 1500, SoundExpressionEffect.None, InterpolationCurve.Logarithmic), music.PlaybackMode.UntilDone)
        game.reset()
    } else if (Math.percentChance(20)) {
        music.play(music.createSoundEffect(WaveShape.Sine, 3897, 5000, 255, 255, 1500, SoundExpressionEffect.Vibrato, InterpolationCurve.Curve), music.PlaybackMode.UntilDone)
        game.reset()
    } else {
        music.play(music.createSoundEffect(WaveShape.Sawtooth, 1, 5000, 255, 255, 1500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
        game.reset()
    }
})
scene.onOverlapTile(SpriteKind.Enemy, assets.tile`myTile1`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`myTile25`)
    music.play(music.createSoundEffect(WaveShape.Square, 400, 600, 255, 0, 300, SoundExpressionEffect.Warble, InterpolationCurve.Linear), music.PlaybackMode.InBackground)
    timer.after(3000, function () {
        tiles.setTileAt(location, assets.tile`myTile1`)
        music.play(music.createSoundEffect(WaveShape.Noise, 1587, 1, 255, 0, 111, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
    })
})
function MuchroomStartAngryMoving () {
    game.showLongText("uncorrect!", DialogLayout.Bottom)
    if (game2 == 1) {
        slowness += -300
        tasks += -1
        controller.moveSprite(itemplayer, 70, 70)
    } else {
        sprites.destroyAllSpritesOfKind(SpriteKind.Projectile)
        mySprite.setKind(SpriteKind.Enemy)
        NotebooksLeft.setFlag(SpriteFlag.Invisible, false)
        game2 = 1
        slowness = 2000
        tiles.setCurrentTilemap(tilemap`level32`)
        tiles.placeOnTile(mySprite, tiles.getTileLocation(25, 37))
    }
    if (tasks == 0) {
        game2 = 2
    }
}
scene.onOverlapTile(SpriteKind.Food, assets.tile`myTile24`, function (sprite, location) {
    corruptedTeacher.setKind(SpriteKind.glitch)
    tiles.setTileAt(tiles.getTileLocation(24, 49), assets.tile`myTile23`)
    tiles.setTileAt(tiles.getTileLocation(25, 49), assets.tile`myTile22`)
    tiles.setTileAt(tiles.getTileLocation(24, 48), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(25, 48), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(24, 0), assets.tile`myTile23`)
    tiles.setTileAt(tiles.getTileLocation(25, 0), assets.tile`myTile22`)
    tiles.setTileAt(tiles.getTileLocation(24, 1), assets.tile`myTile36`)
    tiles.setTileAt(tiles.getTileLocation(25, 1), assets.tile`myTile36`)
    story.spriteSayText(corruptedTeacher, "Player, you just tried to leave", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "you took all the notebooks from school and you made mistakes in all of them", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "What is wrong with you!?", 10, 1, story.TextSpeed.Fast)
    story.spriteSayText(corruptedTeacher, "I won't let you run away from here", 10, 1, story.TextSpeed.Fast)
})
function StartStoryMode () {
    tiles.setCurrentTilemap(tilemap`level1`)
    mySprite = sprites.create(img`
        . . . . . . . . b b b b . . . . 
        . . . . b b b b a a a a b . . . 
        . c c b b 1 1 a a a a a b b . . 
        c c a a 1 1 a a a a a 1 1 b . . 
        c b a a a a a a a a a 1 1 b . . 
        f b b c c c a a a a a a a c . . 
        f b c c c b b b b a a a a a c . 
        f b c c d d d d d b b a a a a c 
        . c c d c d d d d d d b c a a c 
        . c b d c d d d c d d c c c a f 
        . f d d d d d c d d d c c c b f 
        . f d b b b d d d d d c c c b f 
        . . c d d d d d d d b c b b f f 
        . . f f d d d d c c b f f f f . 
        . f f b b f f c c b d d b f . . 
        . f b b b f f . . b d d d f . . 
        `, SpriteKind.Player)
    itemplayer = sprites.create(img`
        . . . . . . . . b b b b . . . . 
        . . . . b b b b 5 5 5 5 b . . . 
        . c c b b 1 1 5 5 5 5 5 b b . . 
        c c 5 5 1 1 5 5 5 5 5 1 1 b . . 
        c b 5 5 5 5 5 5 5 5 5 1 1 b . . 
        f b b c c c 5 5 5 5 5 5 5 c . . 
        f b c c c b b b b 5 5 5 5 5 c . 
        f b c c d d d d d b b 5 5 5 5 . 
        . c c d c d d d d d d b c 5 5 . 
        . c b d c d d d c d d c c c 5 . 
        . f d d d d d c d d d c c c b . 
        . f d b b b d d d d d c c c b . 
        . . c d d d d d d d b c b b f . 
        . . f f d d d d c c b f f f f . 
        . f f b b f f c c b d d b f . . 
        . f b b b f f . . b d d d f . . 
        `, SpriteKind.Player)
    tiles.placeOnTile(itemplayer, tiles.getTileLocation(24, 48))
    tiles.placeOnTile(mySprite, tiles.getTileLocation(25, 42))
    scene.cameraFollowSprite(itemplayer)
    controller.moveSprite(itemplayer, 70, 70)
    tasks = 7
    game2 = -1
    lefthand = statusbars.create(0, 4, StatusBarKind.Health)
    lefthand.setLabel("A")
    ItemInHand = 0
    lefthand.setPosition(10, 115)
    righthand = statusbars.create(0, 4, StatusBarKind.Health)
    ItemInHand2 = 0
    righthand.setLabel("B")
    righthand.setPosition(10, 105)
    NotebooksLeft = statusbars.create(0, 4, StatusBarKind.Health)
    NotebooksLeft.setLabel("Notebooks left:" + tasks)
    tasks = 6
    NotebooksLeft.setPosition(50, 10)
    NotebooksLeft.setFlag(SpriteFlag.Invisible, true)
    story.spriteSayText(mySprite, "Hello and welcome to my school", 15, 1, story.TextSpeed.Fast)
    story.spriteSayText(mySprite, "Time to our favorite subject", 15, 1, story.TextSpeed.Fast)
    story.spriteSayText(mySprite, "English language!", 15, 1, story.TextSpeed.Fast)
}
let teachercringe = 0
let slowness = 0
let tests = ""
let NotebooksLeft: StatusBarSprite = null
let mySprite: Sprite = null
let corruptedTeacher: Sprite = null
let righthand: StatusBarSprite = null
let lefthand: StatusBarSprite = null
let ItemInHand = 0
let projectile: Sprite = null
let ItemInHand2 = 0
let mySprite3: Sprite = null
let itemplayer: Sprite = null
let tasks = 0
let game2 = 0
game2 = -2
if (info.highScore() == 0) {
    scene.setBackgroundImage(img`
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111ccc111111111111111111111111111111111111111111111111
        11111111aaaaa11111111111111111111111111111111111111111111111111111111111111cccccc1111111111111111111111111111ccc111111111111111111111111111111111111111111111111
        11111111aaaaa11111111111111111111111111111111aaa1111111111111aaa11111111111cccccccc11111111111111111111111111ccc111111111111111111111111111111111111166111111111
        11111111aaaaa11111111aaa111111111111111111111aaa1111111111111aaa11111111111cccccccc11111111111111111111111111ccc111111111111111111111111111111111111616111611111
        11111111aaa1111111111aaa111111111111111111111aaa111111111111aaaa11111111111ccc1cccc11111111111111111111111111ccc1111111111111111ccc11111111111161116111611611111
        11111111aaa1111111111aaa111111111111111111111aaa111111111111aaaa11111111111ccc1111111111111111111111111111111ccc1111111111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa11111111111aaaa111111111111ccc1111111111111111111111111111111ccc1111111111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa11111111111aaaaaaaaa1111111ccc1111111111111111111111111111111ccc111ccc1111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa1111111111aaaa1aaaaa1111111ccc1111111111111111111111111111111ccc111ccc111ccc1111ccc11111111111611161111111616111
        11111111aaa1111111111aaa111111111111111111111aaa111aaaaaa1aaaa1aaaaa1111111cccccccc1111111111111111111ccc1111ccc111ccc11cccc1111ccc11111111111611161111111661661
        11111111aaa1111111111aaa111111111111aaa111111aaa11aaaaaaaaaaa11aaa111111111cccccccc111111111111111ccccccc1111ccc1111111ccccc1111ccc11111111111611161111111661161
        11111111aaa1111111111aaa111111aaa111aaa111111aaa11aaaaaaaaaaa1aaaa111111111cccccccc1111111ccc111ccccccccc1111ccc1111111cccc11111ccc11ccc111111161161111161661161
        1111111aaaa1111111111aaa111111aaa11aaaa1aaaaaaaa1aaaaaaa1aaa11aaaa111111111ccc111111111ccccccc11ccccccccc1111ccc1111111ccc111111ccc1cccc111111116161116611661161
        1111111aaaa1111111111aaa111111aaa11aaaa1aaaaaaaaaaaaaaaa111111aaaa111111111ccc111111111ccccccc11ccccccccc1111ccc1111111ccc111111cccccccc111116661661161111611161
        1111111aaa11111111111aaa111111aaa1aaaaa1aaaaaaaaaaaaaaaa111111aaaa111111111ccc111111111ccccccc11ccc1ccccc1111ccc1111111ccc11111ccccccccc111111111116611111611161
        1111111aaa11111111111aaa111111aaaaaaaaa1aaaaaaaaaaaaaa111111111aaaa11111111ccc111111111ccccccc11ccc1ccccc1111ccc1111111cccc1111cccccccccc11111111111111111611611
        1111111aaa11111aaaa11aaa111111aaaaaaaaa11aaaaaaaaaaaa1111111111aaaaa1111111ccc11111111cccccccc11ccccccccc1111ccc11ccc11cccc1111cccccccccc11111111111111111111611
        1111111aaaaaaaaaaaa11aaaaaaaaa1aaaaaaaa11aaaaaaa1aaaa11111111111aaaaa111111ccc1111ccc1cccc1ccc1cccccccccc1111ccc11ccc111ccc1111cccccc1ccc11111111111111111111111
        1111111aaaaaaaaaaaa11aaaaaaaaa11aaaaaaa11aaaaaa111aaaaaaaa11aaaaaaaaa111111cccccccccc1cccc1ccc1cccccccccc111cccc11ccc111ccc1111ccccc11ccc11111116111111111111111
        11111111aaaaaaaaa1111aaaaaaaaa11aaaaaaa11aaaaaa111aaaaaaaa11aaaaaaaaa111111cccccccccc1cccc1ccc1ccccccccc1111cccc11ccc111ccc1111cccc111ccc11111161661111111111111
        1111111111111111111111111111111aaaaaaaa11aaaaaa1111aaaaaaa11aaaaaaaa1111111cccccccccc1cccc1ccccccccccccc1111cccc11ccc111cccc111cccc111ccc11111161116111611111111
        1111111111111111111111111111111aaaaaaaa11aaaaa111111aaaa111111aaaa11111111111111111111ccc11ccccccccccccc11111ccc11ccc111cccc11cccc1111ccc11111161116116611111111
        1111111111111111111111111111111aaa1aaa11111111111111111111111111111111111111111111111111111ccccccc1ccccc1111111111ccc1cccccc11cccc1111ccc11111611116166161161111
        111111111111111111111111111111aaaaaaaa6661111111111111111111111111111116666666666666666666666666666cccc66666666666ccccccccc111cccc1111ccc11111611111661116161111
        111111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc6666666666666cccccc1111ccc1111cccc11111611111616116161111
        111111111111111111111111111111aaa1aaa6666666666666666666666666666666666666666666666666666666666666ccccc6666666666666cccc6666611111111cccc11111161116116116161111
        11111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666cccccc666666666666666666666611111111ccc111111116161116116161111
        11111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc6666666666666666666666611111111111111111116161116116161111
        11111111111111111111111111111aaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc66666666666666666666666611111111111111111111611116661111111
        11111111111111111111111111111aaaaaa6666666666666666666666666666666666666666666666666666666666666ccccc66666666666666666666666611111111111111111111111111111111111
        11111111111111111111111111111aaaa166666666666666666666666666666666666666666666666666666666666666cccc666666666666666666666666611111111111111111111111111111111111
        111111111111111111111111111111111166666666666666666666666666666666666666666666666666666666666666ccc6666666666666666666666666611111111111111111111111111111111111
        1111111111111111111111111111111111666666666666666666666666666666666666666666661116666666666666666666666666666666666666666666611111111111111111111111111111111111
        1111111111111111111111111111111111666666666666666666666666666666666666666666611116666666666666666666666666666666666666666666611111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611116666666666666666666661116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611116666666661111666666111116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611111666661111111166611111116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611111666661111111166611111166666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666111111666611111111166611116666666666666666666666111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666666111111666611116611166611166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666666111111666611116611166111166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661111111166611111111166111166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661111111166661111111166111666666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661116611166661111111161111666666666666666666666661111551111111551155511511551155515111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611116611166661111111111111666666666666666666666611115115111115111115115151515115115111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611116611116661116111111116666666666666666666666611115115111111551115115551551115115111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611166111116661111661111116666666666666666666666611115555155511115115115151515115115111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111161111116661111661111116666666666666666666666611115115111111551115115151515115111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111161111116666111661111116666611166666666666666611111111111111111111111111111111115111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111661111116666111661111111161111166666666666666111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc661111666661116666111161111111111111166666666666666111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc661111666661116666111111116111111111666666666666666111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661116666611111116661111166666666666666666111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661111666611111166666666666666666666666666111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661111666661116666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666666111666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666661111666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666611111166666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666111666111111111666666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111111111666666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111661111166666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111666111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666611166666666666666666666111666111666611166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666611166666611166666666666111666666666111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666611166666611166666666666111666666661111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666666666666611166666666666111666666661111666666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666666666666666666666666666111666666111116666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666666666666666666666666666666111666666111116666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666666666661111666666666666666666666666111166666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611166661111666611116666666666666666111666666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611111111111161111116666666666666666666666666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611111111111111111116666666666666666666666666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666661111111111111111666666666111666666666666666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666611116661111166666666666111666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666111666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666666666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666666666666666666666666666111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666611111111111111111666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddddbbbbbbbbbddddddddddddfffff1111116666666666666666661111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbccccdddddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        `)
} else if (info.highScore() == 1) {
    scene.setBackgroundImage(img`
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111ccc111111111111111111111111111111111111111111111111
        11111111aaaaa11111111111111111111111111111111111111111111111111111111111111cccccc1111111111111111111111111111ccc111111111111111111111111111111111111111111111111
        11111111aaaaa11111111111111111111111111111111aaa1111111111111aaa11111111111cccccccc11111111111111111111111111ccc111111111111111111111111111111111111166111111111
        11111111aaaaa11111111aaa111111111111111111111aaa1111111111111aaa11111111111cccccccc11111111111111111111111111ccc111111111111111111111111111111111111616111611111
        11111111aaa1111111111aaa111111111111111111111aaa111111111111aaaa11111111111ccc1cccc11111111111111111111111111ccc1111111111111111ccc11111111111161116111611611111
        11111111aaa1111111111aaa111111111111111111111aaa111111111111aaaa11111111111ccc1111111111111111111111111111111ccc1111111111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa11111111111aaaa111111111111ccc1111111111111111111111111111111ccc1111111111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa11111111111aaaaaaaaa1111111ccc1111111111111111111111111111111ccc111ccc1111111111ccc11111111111611116111161611111
        11111111aaa1111111111aaa111111111111111111111aaa1111111111aaaa1aaaaa1111111ccc1111111111111111111111111111111ccc111ccc111ccc1111ccc11111111111611161111111616111
        11111111aaa1111111111aaa111111111111111111111aaa111aaaaaa1aaaa1aaaaa1111111cccccccc1111111111111111111ccc1111ccc111ccc11cccc1111ccc11111111111611161111111661661
        11111111aaa1111111111aaa111111111111aaa111111aaa11aaaaaaaaaaa11aaa111111111cccccccc111111111111111ccccccc1111ccc1111111ccccc1111ccc11111111111611161111111661161
        11111111aaa1111111111aaa111111aaa111aaa111111aaa11aaaaaaaaaaa1aaaa111111111cccccccc1111111ccc111ccccccccc1111ccc1111111cccc11111ccc11ccc111111161161111161661161
        1111111aaaa1111111111aaa111111aaa11aaaa1aaaaaaaa1aaaaaaa1aaa11aaaa111111111ccc111111111ccccccc11ccccccccc1111ccc1111111ccc111111ccc1cccc111111116161116611661161
        1111111aaaa1111111111aaa111111aaa11aaaa1aaaaaaaaaaaaaaaa111111aaaa111111111ccc111111111ccccccc11ccccccccc1111ccc1111111ccc111111cccccccc111116661661161111611161
        1111111aaa11111111111aaa111111aaa1aaaaa1aaaaaaaaaaaaaaaa111111aaaa111111111ccc111111111ccccccc11ccc1ccccc1111ccc1111111ccc11111ccccccccc111111111116611111611161
        1111111aaa11111111111aaa111111aaaaaaaaa1aaaaaaaaaaaaaa111111111aaaa11111111ccc111111111ccccccc11ccc1ccccc1111ccc1111111cccc1111cccccccccc11111111111111111611611
        1111111aaa11111aaaa11aaa111111aaaaaaaaa11aaaaaaaaaaaa1111111111aaaaa1111111ccc11111111cccccccc11ccccccccc1111ccc11ccc11cccc1111cccccccccc11111111111111111111611
        1111111aaaaaaaaaaaa11aaaaaaaaa1aaaaaaaa11aaaaaaa1aaaa11111111111aaaaa111111ccc1111ccc1cccc1ccc1cccccccccc1111ccc11ccc111ccc1111cccccc1ccc11111111111111111111111
        1111111aaaaaaaaaaaa11aaaaaaaaa11aaaaaaa11aaaaaa111aaaaaaaa11aaaaaaaaa111111cccccccccc1cccc1ccc1cccccccccc111cccc11ccc111ccc1111ccccc11ccc11111116111111111111111
        11111111aaaaaaaaa1111aaaaaaaaa11aaaaaaa11aaaaaa111aaaaaaaa11aaaaaaaaa111111cccccccccc1cccc1ccc1ccccccccc1111cccc11ccc111ccc1111cccc111ccc11111161661111111111111
        1111111111111111111111111111111aaaaaaaa11aaaaaa1111aaaaaaa11aaaaaaaa1111111cccccccccc1cccc1ccccccccccccc1111cccc11ccc111cccc111cccc111ccc11111161116111611111111
        1111111111111111111111111111111aaaaaaaa11aaaaa111111aaaa111111aaaa11111111111111111111ccc11ccccccccccccc11111ccc11ccc111cccc11cccc1111ccc11111161116116611111111
        1111111111111111111111111111111aaa1aaa11111111111111111111111111111111111111111111111111111ccccccc1ccccc1111111111ccc1cccccc11cccc1111ccc11111611116166161161111
        111111111111111111111111111111aaaaaaaa6661111111111111111111111111111116666666666666666666666666666cccc66666666666ccccccccc111cccc1111ccc11111611111661116161111
        111111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc6666666666666cccccc1111ccc1111cccc11111611111616116161111
        111111111111111111111111111111aaa1aaa6666666666666666666666666666666666666666666666666666666666666ccccc6666666666666cccc6666611111111cccc11111161116116116161111
        11111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666cccccc666666666666666666666611111111ccc111111116161116116161111
        11111111111111111111111111111aaaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc6666666666666666666666611111111111111111116161116116161111
        11111111111111111111111111111aaaaaaa666666666666666666666666666666666666666666666666666666666666ccccc66666666666666666666666611111111111111111111611116661111111
        11111111111111111111111111111aaaaaa6666666666666666666666666666666666666666666666666666666666666ccccc66666666666666666666666611111111111111111111111111111111111
        11111111111111111111111111111aaaa166666666666666666666666666666666666666666666666666666666666666cccc666666666666666666666666611111111111111111111111111111111111
        111111111111111111111111111111111166666666666666666666666666666666666666666666666666666666666666ccc6666666666666666666666666611111111111111111111111111111111111
        1111111111111111111111111111111111666666666666666666666666666666666666666666661116666666666666666666666666666666666666666666611111111111111111111111111111111111
        1111111111111111111111111111111111666666666666666666666666666666666666666666611116666666666666666666666666666666666666666666611111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611116666666666666666666661116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611116666666661111666666111116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611111666661111111166611111116666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666611111666661111111166611111166666666666666666666111111111111111111111111111111111111
        11111111111111111111111111bbbbbbbbbbbbbb666666666666666666666666666666666666111111666611111111166611116666666666666666666666111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666666111111666611116611166611166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666666111111666611116611166111166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661111111166611111111166111166666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661111111166661111111166111666666666666666666666661111111111111111111111111111111111111
        1111111111111111111111bbbbaaaaaaaaaaaaaabbbbbbbbbbbbbb6666666666666666666661116611166661111111161111666666666666666666666661551111111551155511511551155515111111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611116611166661111111111111666666666666666666666615115111115111115115151515115115111111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611116611116661116111111116666666666666666666666615115111111551115115551551115115111111
        1111111111111111111bbbbbbbaaaaaaaaaaaaaaaaa1111111bbbbbbbccccccccc6666666611166111116661111661111116666666666666666666666615555155511115115115151515115115111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111161111116661111661111116666666666666666666666615115111111551115115151515115111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111161111116666111661111116666611166666666666666611111111111111111111111111111115111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc666111661111116666111661111111161111166666666666666116661111116611666116116616661616616661
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc661111666661116666111161111111111111166666666666666116116111116161616161616111611116116111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaa1111111aaaaaaaccccccccc661111666661116666111111116111111111666666666666666116661166616611666166616111611616116611
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661116666611111116661111166666666666666666116116111116111661161616111611616116111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661111666611111166666666666666666666666666116661111116111616161616611611616616661
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666661111666661116666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc661116666666111666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111bbb1111111aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccc666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        1111111111111111111cccaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccbbbbbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666666666666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666661111666666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666666666611111166666666661111111111111111111111111111111111111111
        111111111111111ccccaaaaaaaaaaaaaaaaabbbbbbbbbbbbbbcccccccccccbbbbbffff666666666666666666666666666111666111111111666666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111111111666666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111661111166666661111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666666666666666666666666666111666111666111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666611166666666666666666666111666111666611166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaaaaaaaabbbbbbbddddddddddddddddddcccccccbbbbbffff666611166666611166666666666111666666666111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666611166666611166666666666111666666661111166666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666666666666611166666666666111666666661111666666611111111111111111111111111111111111111111
        111111111111cccaaaaaaaccccbbbdddddddcccccddddddccccddddddccccccccc6666666666666666666666666666666111666666111116666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666666666666666666666666666666111666666111116666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666666666661111666666666666666666666666111166666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611166661111666611116666666666666666111666666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611111111111161111116666666666666666666666666666611111111111111111111111111111111111111111
        111111111111fffaaaaccccccccccdddddddcccccddddddccccddddddbbbbccccc6666611111111111111111116666666666666666666666666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666661111111111111111666666666111666666666666666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666611116661111166666666666111666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666111666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666666666666611166666666661111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccddddddddddddddddddddddddddddddddfffff6666666666666666666666666666666666666666666666666666666111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666111111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666666666666666666666666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddbbdddddddddbbbdddddddddfffff6666666666666666666666666666611111111111111111666666666611111111111111111111111111111111111111
        111111111111fffbbbbccccccccccdddddddddddbbbbbbbbbddddddddddddfffff1111116666666666666666661111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111fffffffbbbbbbbcccbbbbdddddddbbbbbbbbbddddddddcccc111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbccccdddddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        111111111111111ffffffffffffffbbbbcccccccddddddddddddddfffffff111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffbbbbdddddddbbbcccccccfffffffbbbbbbbfffffffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111fffdddddddddddbbb1111111fffffffbbbbbbbbbbbfffff1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
        `)
} else {
	
}
game.onUpdate(function () {
    if (game2 == 1) {
        UpdateItem()
        if (teachercringe == 0) {
            timer.throttle("action", slowness, function () {
                scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 500)
                music.play(music.createSoundEffect(WaveShape.Square, 200, 1, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                timer.after(100, function () {
                    scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 0)
                })
            })
        } else if (teachercringe == 0) {
            timer.throttle("action", slowness, function () {
                scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 500)
                music.play(music.createSoundEffect(WaveShape.Square, 200, 1, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                timer.after(100, function () {
                    scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 0)
                })
            })
        } else {
        	
        }
        NotebooksLeft.setLabel("Notebooks left:" + tasks)
    } else if (game2 == 2) {
        UpdateItem()
        if (teachercringe == 0) {
            timer.throttle("action", slowness, function () {
                scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 500)
                music.play(music.createSoundEffect(WaveShape.Square, 200, 1, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                timer.after(100, function () {
                    scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 0)
                })
            })
        } else if (teachercringe == 0) {
            timer.throttle("action", slowness, function () {
                scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 500)
                music.play(music.createSoundEffect(WaveShape.Square, 200, 1, 255, 0, 200, SoundExpressionEffect.None, InterpolationCurve.Curve), music.PlaybackMode.InBackground)
                timer.after(100, function () {
                    scene.followPath(mySprite, scene.aStar(mySprite.tilemapLocation(), itemplayer.tilemapLocation()), 0)
                })
            })
        } else {
        	
        }
        NotebooksLeft.setLabel("Find the exit!")
    } else if (game2 == 4) {
        NotebooksLeft.setLabel("Notebooks left:" + tasks)
        UpdateItem()
    } else {
    	
    }
})
game.onUpdateInterval(500, function () {
	
})
