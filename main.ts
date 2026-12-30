/*
Copyright (C): 2021-2026, yulin Blue Origin
Independent RGB / NeoPixel extension split from zctx-board-v4
load dependency
"zctx-neopixel": "github:zctxcode/zctx-neopixel"
*/

//% color="#2699BF" weight=29 icon="\uf0eb"
namespace zctxNeopixel {

    let boardStrip: neopixel.Strip;

    /**
     * 初始化并获取板载 4 颗 RGB 编程灯条对象 (默认引脚 P12)
     */
    //% blockId=zctxNeopixel_RGB_Program block="RGB_Program"
    //% weight=99
    //% blockGap=10
    export function RGB_Program(): neopixel.Strip {
        if (!boardStrip) {
            boardStrip = neopixel.create(DigitalPin.P12, 4, NeoPixelMode.RGB);
        }
        return boardStrip;
    }

    /**
     * 设置板载 RGB 编程灯亮度 (0-255)
     * @param brightness 亮度值 (0-255)
     */
    //% blockId=zctxNeopixel_setBrightness block="Set RGB brightness %brightness"
    //% weight=95
    //% blockGap=10
    //% brightness.min=0 brightness.max=255 brightness.defl=128
    export function setBrightness(brightness: number): void {
        RGB_Program().setBrightness(brightness);
    }

    /**
     * 将板载全部 4 颗 RGB 灯设为指定颜色并立即显示
     * @param color 预设颜色
     */
    //% blockId=zctxNeopixel_showColor block="Set all RGB color %color"
    //% weight=94
    //% blockGap=10
    export function showColor(color: NeoPixelColors): void {
        RGB_Program().showColor(neopixel.colors(color));
    }

    /**
     * 使用 R/G/B 数值设置板载全部 RGB 灯并立即显示
     * @param r 红色 (0-255)
     * @param g 绿色 (0-255)
     * @param b 蓝色 (0-255)
     */
    //% blockId=zctxNeopixel_showRGB block="Set all RGB R %r G %g B %b"
    //% weight=93
    //% blockGap=10
    //% r.min=0 r.max=255 g.min=0 g.max=255 b.min=0 b.max=255
    export function showRGB(r: number, g: number, b: number): void {
        RGB_Program().showColor(neopixel.rgb(r, g, b));
    }

    /**
     * 设置板载单颗 RGB 灯颜色并立即显示 (编号 0-3)
     * @param index 灯珠编号 (0-3)
     * @param color 预设颜色
     */
    //% blockId=zctxNeopixel_setPixelColor block="Set RGB pixel %index color %color"
    //% weight=92
    //% blockGap=10
    //% index.min=0 index.max=3
    export function setPixelColor(index: number, color: NeoPixelColors): void {
        let strip = RGB_Program();
        strip.setPixelColor(index, neopixel.colors(color));
        strip.show();
    }

    /**
     * 使用 R/G/B 数值设置板载单颗 RGB 灯并立即显示 (编号 0-3)
     * @param index 灯珠编号 (0-3)
     * @param r 红色 (0-255)
     * @param g 绿色 (0-255)
     * @param b 蓝色 (0-255)
     */
    //% blockId=zctxNeopixel_setPixelRGB block="Set RGB pixel %index R %r G %g B %b"
    //% weight=91
    //% blockGap=10
    //% index.min=0 index.max=3
    //% r.min=0 r.max=255 g.min=0 g.max=255 b.min=0 b.max=255
    export function setPixelRGB(index: number, r: number, g: number, b: number): void {
        let strip = RGB_Program();
        strip.setPixelColor(index, neopixel.rgb(r, g, b));
        strip.show();
    }

    /**
     * 在板载 RGB 灯上显示彩虹渐变
     * @param startHue 起始色相 (1-360)
     * @param endHue 结束色相 (1-360)
     */
    //% blockId=zctxNeopixel_showRainbow block="Show rainbow from %startHue to %endHue"
    //% weight=90
    //% blockGap=10
    //% startHue.min=1 startHue.max=360 startHue.defl=1
    //% endHue.min=1 endHue.max=360 endHue.defl=360
    export function showRainbow(startHue: number, endHue: number): void {
        RGB_Program().showRainbow(startHue, endHue);
    }

    /**
     * 关闭全部板载 RGB 编程灯
     */
    //% blockId=zctxNeopixel_clear block="Clear all RGB"
    //% weight=89
    //% blockGap=10
    export function clear(): void {
        let strip = RGB_Program();
        strip.clear();
        strip.show();
    }

}
