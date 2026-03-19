const puppeteer = require('puppeteer-core');
const SPEED = 90

const typeracer = async (url) => {
    const browser =  await puppeteer.launch({
    headless: false,
    executablePath: `C:/Program Files/Google/Chrome/Application/chrome.exe`
    })
    const page = await browser.newPage()

    await page.setViewport({width: 1920, height: 1080})
    await page.goto(url, { waitUntil:'domcontentloaded'} )
    
    await page.waitForSelector('a.gwt-Anchor.prompt-button.bkgnd-green')
    await page.click(`a.gwt-Anchor.prompt-button.bkgnd-green`)

    await page.waitForSelector('.arrowPopup.arrowPopup-start')

    const text = await page.evaluate(() => {
        const finalPar = []
        const text = document.querySelectorAll('span[unselectable="on"]')
        text.forEach((word, index) => {
            finalPar.push(word.textContent)
        })
        return "".concat(...finalPar)
    })

    await page.keyboard.type(text, { delay: SPEED })
}

typeracer('https://play.typeracer.com/')