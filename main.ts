/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Yusuf Ahmed
 * Created on: Feb 2026
 * This program tells the temperature in Kelvin
*/

let temperature: number

basic.clearScreen()
basic.showIcon(IconNames.Happy)
basic.pause(1000)

input.onButtonPressed(Button.A, function () {
    temperature = input.temperature()
    basic.clearScreen()
    basic.showString('The temperature is: ' + (temperature + 273.15) + ' K')
    temperature = Math.round(temperature)
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
    basic.pause(1000)
})
