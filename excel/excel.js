const Exceljs=require ('exceljs');
//import {test,expect} from '@playwright/test'


async function writeExcelTest(searchValue,replacedValue,filePath,change){
const workbook=new Exceljs.Workbook();
await workbook.xlsx.readFile(filePath)
const worksheet=workbook.getWorksheet('Sheet1');
const output=await readExcel(worksheet,searchValue);
const cell=worksheet.getCell(output.row,output.column+change.columnChange);
cell.value=replacedValue
await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet,searchValue)
{
    let output={row:-1,column:-1}
    worksheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,colNumber)=>{

        if(cell.value===searchValue)
        {

            output.row=rowNumber;
            output.column=colNumber;
            console.log(cell.value)
            console.log(output.row);
            console.log(output.column);
        }
    })
})

return output;
}

writeExcelTest(2,22,"c:\\Users\\User\\Desktop\\playwrighttest.xlsx",{rowChange:0,columnChange:3})