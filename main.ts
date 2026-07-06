input.onGesture(Gesture.Shake, function () {
    radio.sendString("Duck")
    basic.showString("Hello!")
})
radio.setGroup(1)
