import re

# Read the file
with open('index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# USD to INR conversion rate (approximate)
conversion_rate = 83

# Function to convert USD to INR
def convert_price(match):
    amount = match.group(1)
    cents = match.group(2)
    usd_value = float(f"{amount}.{cents}")
    inr_value = int(usd_value * conversion_rate)
    return f"₹{inr_value}.00"

# Replace all $ prices with ₹ prices
content = re.sub(r'\$(\d+)\.(\d+)', convert_price, content)

# Update branding
content = content.replace('Anon - eCommerce Website', 'HAPPY DEAL - eCommerce Website')
content = content.replace('Anon\'s logo', 'HAPPY DEAL logo')
content = content.replace('Subscribe the <b>Anon</b>', 'Subscribe the <b>HAPPY DEAL</b>')
content = content.replace('Copyright &copy; <a href="#">Anon</a> all rights reserved.', 
                         'Copyright &copy; <a href="#">HAPPY DEAL</a> all rights reserved. | Made by AJAY KUMAR - Kolkata, India')

# Update currency options
content = content.replace('<option value="usd">USD &dollar;</option>',
                         '<option value="inr">INR &#8377;</option>')
content = content.replace('<option value="eur">EUR &euro;</option>',
                         '<option value="usd">USD &dollar;</option>')

# Update currency in mobile menu
content = re.sub(r'<a href="#" class="submenu-title">USD &dollar;</a>',
                '<a href="#" class="submenu-title">INR &#8377;</a>', content)
content = re.sub(r'<a href="#" class="submenu-title">EUR &euro;</a>',
                '<a href="#" class="submenu-title">USD &dollar;</a>', content)

# Update language options to add Hindi
content = content.replace('<option value="en-US">English</option>\n            <option value="es-ES">Espa&ntilde;ol</option>\n            <option value="fr">Fran&ccedil;ais</option>',
                         '<option value="en-IN">English</option>\n            <option value="hi">हिन्दी (Hindi)</option>\n            <option value="bn">বাংলা (Bengali)</option>')

# Update mobile language menu
content = re.sub(r'<li class="submenu-category">\s*<a href="#" class="submenu-title">English</a>\s*</li>\s*<li class="submenu-category">\s*<a href="#" class="submenu-title">Espa&ntilde;ol</a>\s*</li>\s*<li class="submenu-category">\s*<a href="#" class="submenu-title">Fren&ccedil;h</a>\s*</li>',
                r'<li class="submenu-category">\n                <a href="#" class="submenu-title">English</a>\n              </li>\n\n              <li class="submenu-category">\n                <a href="#" class="submenu-title">हिन्दी (Hindi)</a>\n              </li>\n\n              <li class="submenu-category">\n                <a href="#" class="submenu-title">বাংলা (Bengali)</a>\n              </li>', content)

# Update free shipping message
content = content.replace('This Week Order Over - $55', 'This Week Order Over - ₹4,500')

# Update contact address
content = re.sub(r'419 State 414 Rte\s*Beaver Dams, New York\(NY\), 14812, USA',
                'Kolkata, West Bengal\n              India', content)

# Update phone and email
content = content.replace('tel:+607936-8058', 'tel:+919876543210')
content = content.replace('(607) 936-8058', '+91 98765 43210')
content = content.replace('example@gmail.com', 'happydeal@gmail.com')

# Write the updated content
with open('index.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Conversion complete! All prices converted to INR and website updated for Indian market.")
