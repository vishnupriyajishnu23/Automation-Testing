import{test,expect} from "@playwright/test"

test('Download File @file',async({page})=>{
await page.goto("https://demoqa.com/upload-download")
const downloadBtn = page.locator('#downloadButton')



const [download_file]=await Promise.all([

    page.waitForEvent('download'),//to down load a file
    await downloadBtn.click()
])

await download_file.saveAs("c:\\Users\\User\\Downloads\\sampleobsqura.jpeg")

await page.waitForTimeout(3000)
})


test('Upload File @file',async({page})=>{
await page.goto("https://demoqa.com/upload-download")
const chooseFile = page.locator('#uploadFile')
//await chooseFile.click()
//

await chooseFile.setInputFiles("c:\\Users\\User\\Downloads\\sampleobsqura.jpeg")

await page.waitForTimeout(3000)

})

test('Upload excel file',async({page})=>{
await page.goto("https://demoqa.com/upload-download")
const chooseFile = page.locator('#uploadFile')
//await chooseFile.click()
//

await chooseFile.setInputFiles("c:\\Users\\User\\Downloads\\playwrighttest.xlsx")

await page.waitForTimeout(3000)

})


//test.only('Upload PDF',async({page})=>{
//await page.goto("https://tiny.host/pdf-upload/")
//const uploadPdf = page.getByTestId('TinyUpload-input-upload-file')


//await uploadPdf.setInputFiles("c:\\Users\\User\\Downloads\\sampleobsqura.jpeg")
//await page.waitForTimeout(3000)
//})

