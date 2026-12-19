from playwright.sync_api import sync_playwright
from pathlib import Path
import json
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 page=b.new_page()
 page.set_default_timeout(12000)
 page.on('pageerror',lambda e:print(e))
 page.clock.set_fixed_time("2026-12-14T18:00:00Z")
 page.goto(Path('dist/DSA Addiction.html').resolve().as_uri())
 page.wait_for_selector('h1')
 def click(s):page.get_by_role('button',name=s,exact=True).click()
 print(page.locator('h1').inner_text())
 page.locator('.row').first.click()
 click('Skipped')
 click('Open notebook')
 click('← Back to Recall')
 click('Reset step')
 assert page.get_by_role('button',name='Open notebook').is_disabled()
 click('Attempted')
 click('Open notebook')
 page.reload()
 click('Resume session')
 click('Notes written')
 click('Hide reference and rebuild')
 click('Not yet')
 click('← Back to Rebuild')
 click('Yes')
 click('Hint')
 click('← Back to Solve')
 click('Independent')
 for box in page.get_by_role('checkbox').all():box.check()
 page.locator('select').last.select_option('None')
 click('Save and schedule')
 click('Return to dashboard')
 def read():return json.loads(page.evaluate("localStorage['ascent-v2']"))
 assert len(read()['attempts'])==1
 assert read()['attempts'][0]['grade']=='Green'
 page.on("dialog",lambda dialog:dialog.accept())
 click("Edit week 3 start")
 page.get_by_label('Week 3 start').fill('2026-12-30')
 click('Save dates')
 assert read()['settings']==dict(start='2026-12-16',target='2027-03-02')
 page.reload()
 assert '2026-12-16' in page.locator('.weekTitle').first.inner_text()
 click('Progress')
 click('Undo activity')
 assert read()['attempts']==[]
 click('Notebook')
 page.locator('.row').first.click()
 click('Cancel session')
 assert read()['active'] is None
 print('Back, reset, correction, linked dates, undo and cancel passed')
 page.set_viewport_size({'width':375,'height':800})
 for tab in ['Practice','Progress','Settings','Notebook']:
  click(tab)
  assert page.evaluate('document.documentElement.scrollWidth')<=375,tab
 page.evaluate("""localStorage.clear();localStorage.setItem('ascent-v1',JSON.stringify([{id:0,pass:true,day:18000,due:18001,rank:1}]))""")
 page.reload()
 click('Start review')
 assert 'Two Sum' in page.locator('dialog').inner_text()
 assert 'Expected O(n)' not in page.locator('dialog').inner_text()
 print('Offline, resume, completion, mobile, legacy review passed')
 page.keyboard.press("Escape")
 click("Practice")
 click("60 min · 2 Q")
 assert "Two Sum" not in page.locator("dialog").inner_text()
 page.locator("dialog select").first.select_option("Independent")
 click("Submit set")
 click("← Back to Solve")
 assert read()['active']['started'] is None
 click("Submit set")
 for box in page.get_by_role("checkbox").all():box.check()
 page.locator("select").last.select_option("None")
 click("Save and schedule")
 click("Return to dashboard")
 log=read()["attempts"]
 assert log[-1]["result"]=="Incomplete" and log[-2]["result"]=="Independent"
 click("Settings")
 backup=json.dumps(read()).encode()
 page.locator('input[type=file]').set_input_files({"name":"test.json","mimeType":"application/json","buffer":backup})
 click("Replace progress")
 assert len(read()["attempts"])==3
 legacy=page.evaluate("localStorage.getItem('ascent-v1')").encode()
 page.locator('input[type=file]').set_input_files({"name":"legacy.json","mimeType":"application/json","buffer":legacy})
 click("Replace progress")
 assert len(read()["attempts"])==1 and read()["attempts"][0]["xp"]==50
 print("Legacy JSON import passed")
 page.evaluate("localStorage.setItem('ascent-v2','oops')")
 page.reload()
 page.wait_for_selector('[role=alert]')
 assert page.evaluate("localStorage['ascent-v2']")=="oops"
 print("Mock, import and corrupt save passed")
 b.close()



