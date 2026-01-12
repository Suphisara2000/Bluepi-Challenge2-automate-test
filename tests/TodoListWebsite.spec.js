const { test, expect } = require('@playwright/test')
const { count } = require('node:console')

test('TC01 - Can open website', async ({ page }) => {
  const response = await page.goto('https://abhigyank.github.io/To-Do-List')
  expect(response.status()).toBe(200)
  await expect(page).toHaveTitle('To-Do List')
})

test('TC 02 - URL is invalid', async ({ page }) => {
  const response = await page.goto('https://abhigyank.github.io/To-Do-List-WRONG')
  expect(response.status()).toBe(404)
})

test('TC 03 - Check Elements UI', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await expect(page.locator('h1')).toHaveText('To Do List')
  await expect(page.locator('.mdl-tabs__tab.is-active')).toHaveText('Add Item')
  // await expect(page.locator('.mdl-tabs__tab.is-active')).toHaveText('To-Do List')
  // await expect(page.locator('.mdl-tabs__tab.is-active')).toHaveText('Completed')
  await expect(page.locator('#new-task')).toBeVisible()
  await expect(page.locator('#add-item')).toBeVisible()
})

test('TC 04 - Check add todo item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
  const item = await page.locator('#incomplete-tasks .mdl-checkbox__label').allInnerTexts()
  console.log(item)
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).toHaveText(['Buy milk'])
})

// test('TC 04(2)- Check add todo item with keyboard', async ({ page }) => {
//   await page.goto('https://abhigyank.github.io/To-Do-List/')
//   await page.fill('#new-task', 'Buy milk')
//   await page.press('#new-task', 'Enter')
//   const item = await page.locator('#incomplete-tasks .mdl-checkbox__label').allInnerTexts()
//   console.log(item)
//   await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).toHaveText(['Buy milk'])
// })

test('TC 05 - Check add muti todo item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', '1')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', '1 2 3 4')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', '1.99')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', ' ')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', '1,2,3')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', '/*-+@$^@!')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', 'สวัสดี')
  await page.click('button.mdl-button--fab')
  const items = await page.locator('#incomplete-tasks .mdl-checkbox__label').allInnerTexts()
  console.log(items)
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label'))
  .toHaveText(['Buy milk','1','1 2 3 4','1.99',' ','1,2,3','/*-+@$^@!','สวัสดี'])
})

test('TC 06 - Check add empty item', async ({ page }) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', '')
  await page.click('button.mdl-button--fab')
  const value = await page.locator('#incomplete-tasks .mdl-checkbox__label').count()
  if (value==0) {
    console.log('⚠️ กรุณากรอกข้อความก่อนเพิ่ม todo')
  }
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).toHaveCount(0)
//   const items = await page.locator('#incomplete-tasks .mdl-checkbox__label').allInnerTexts()
//   console.log(items)
//   console.log(value)
})

test('TC 07 - Check item was done' , async ({ page}) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
  await page.locator('input[type="checkbox"][id="1"]').click()
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).not.toContainText(['Buy milk'])
  await expect(page.locator('#completed-tasks li')).toContainText(['Buy milk'])
})

test('TC 08 - Check some item was done' , async ({ page}) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
    await page.fill('#new-task', 'Buy water')
  await page.click('button.mdl-button--fab')
  await page.locator('input[type="checkbox"][id="1"]').click()
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).not.toContainText(['Buy milk'])
  await expect(page.locator('#completed-tasks li')).toContainText(['Buy milk'])
})

test('TC 09 - Check item has been deleted' , async ({ page}) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', 'Buy water')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', 'Buy coke')
  await page.click('button.mdl-button--fab')

  await page.locator('#incomplete-tasks li:has-text("Buy milk") input[type="checkbox"]').click()
  await page.locator('#completed li:has-text("Buy milk") button.delete').click()
  await page.locator('#incomplete-tasks li:has-text("Buy water") button.delete').click()

  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).not.toContainText(['Buy milk','Buy water'])
  await expect(page.locator('#completed-tasks li')).not.toContainText(['Buy milk','Buy water','Buy coke'])
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).toContainText(['Buy coke'])
})

test('TC 10 - Check refresh website' , async ({ page}) => {
  await page.goto('https://abhigyank.github.io/To-Do-List/')
  await page.fill('#new-task', 'Buy milk')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', 'Buy water')
  await page.click('button.mdl-button--fab')
  await page.fill('#new-task', 'Buy coke')
  await page.click('button.mdl-button--fab')
  await page.locator('#incomplete-tasks li:has-text("Buy milk") input[type="checkbox"]').click()
  await page.locator('#incomplete-tasks li:has-text("Buy water") button.delete').click()

  await page.reload()

  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).not.toContainText(['Buy milk','Buy water'])
  await expect(page.locator('#completed-tasks li')).toContainText(['Buy milk'])
  await expect(page.locator('#incomplete-tasks .mdl-checkbox__label')).toContainText(['Buy coke'])
  await expect(page.locator('#completed-tasks li')).not.toContainText(['Buy coke'])
})