# 🛒 Vulnerable E-Commerce Web Application  
**(Intentionally Insecure – For Educational & Ethical Hacking Purposes Only)**

<p align="center">
  <img src="https://img.shields.io/badge/Purpose-Educational-red?style=for-the-badge&logoColor=white" alt="Purpose">
  <img src="https://img.shields.io/badge/Status-Intentionally%20Vulnerable-orange?style=for-the-badge" alt="Status">
  <img src="https://img.shields.io/badge/OWASP-Top%2010%20Coverage-important?style=for-the-badge" alt="OWASP">
</p>

**⚠️ IMPORTANT DISCLAIMER**  
This application is **deliberately insecure** and contains **multiple critical vulnerabilities**.  
**DO NOT** deploy it on any public server or expose it to the internet under any circumstances.  
It is strictly intended for **local academic use**, security training, and ethical hacking practice only.

## 🎯 Project Goal

To create a simple but **realistically vulnerable** full-stack e-commerce application that demonstrates how common insecure coding practices lead to serious security issues, allowing students/security enthusiasts to:

- Understand vulnerability root causes
- Practice identification & exploitation techniques
- Learn importance of secure development practices

## 🛠️ Technology Stack

| Layer         | Technology              | Reason / Note                                 |
|---------------|-------------------------|-----------------------------------------------|
| Frontend      | HTML + CSS              | Classic & minimal – focus on vulnerabilities  |
| Backend       | Node.js + Express.js    | Popular stack with many common mistake patterns |
| Database      | SQLite                  | File-based, easy inspection, no setup needed  |
| Environment   | Localhost only          | 3000 port (default)                           |

## 📂 Project Structure
vulnerable-ecommerce/
├── server.js               # Main Express application
├── package.json
├── database.db             # SQLite database (users, products...)
│
└── public/
├── index.html          # Home / Products page
├── login.html
├── register.html
├── style.css
└── images/             # Product images


## 🚀 Quick Start (Local Setup)

```bash
# 1. Clone or download the project
git clone <repository-url>
cd vulnerable-ecommerce

# 2. Install dependencies
npm install

# 3. Start the vulnerable server
node server.js

# =4. Open in browser
http://localhost:3000

```
## 🧪 Intentionally Implemented Vulnerabilities (OWASP Top 10 Coverage)

## Common Web Vulnerabilities Demo

| # | Vulnerability | OWASP Category | Demonstration Method | Impact |
|---|---------------|----------------|----------------------|--------|
| 1 | SQL Injection | A03:2021 Injection | `' OR '1'='1 / admin' --` | Authentication bypass |
| 2 | Reflected XSS | A03:2021 Injection | `?error=<script>alert('XSS')</script>` | Script execution in browser |
| 3 | Broken Authentication | A07:2021 Identification... | Classic tautology + weak session handling | Unauthorized access |
| 4 | Security Misconfiguration | A05:2021 Security Misconf. | Missing headers, server info leak (Nikto/Nmap) | Information disclosure, attack surface |
| 5 | Sensitive Data Exposure | A04:2021 Insecure Design | Plain-text passwords in SQLite database | Complete credential theft |

### Quick Exploit Examples

**SQL Injection (Login Bypass)**  
Username: admin' --
Password: anything

text

**Reflected XSS**  
http://localhost:3000/login.html?error=<script>alert(document.cookie)</script>

text

**View plain-text passwords**  
```bash
sqlite3 database.db "SELECT username, password FROM users;"
```
## 🔧 Tools Used During Testing

- **Browser Developer Tools** (F12 / Inspect Element)
- **Burp Suite** (Community Edition) 
- **Nikto** (Web server scanner)
- **Nmap** (Port & service discovery)
- **SQLite CLI** / **DB Browser for SQLite**

## ⚖️ Ethical & Legal Notice

**⚠️ VERY IMPORTANT – PLEASE READ CAREFULLY**

- This project was created **exclusively for educational and academic purposes**
- It is **intentionally vulnerable** and contains **serious security flaws** by design
- All demonstrations, testing, and exploitation practice **must** be conducted  
  **exclusively in a controlled local environment** (localhost / your own machine)
- **Using this code (or similar vulnerable code) against any system, server, or application**  
  **without explicit written permission from the owner** is **illegal**  
  and may violate computer crime laws in most countries (including India — IT Act 2000/2008)
- The author(s) and maintainers of this project take **absolutely no responsibility**  
  for any misuse, damage, legal consequences, or harm resulting from this material

**This is a learning tool — not a weapon.**

---

## 🎓 Learning Recommendations  
(How to Turn This Vulnerable App into a Secure One)

After successfully exploiting and understanding each vulnerability, challenge yourself with these practical security improvements:

### Recommended Security Fixes

1. **Prevent SQL Injection**  
   - Use **parameterized queries** / prepared statements  
   - Or use an ORM with safe query generation (e.g. Sequelize, Knex.js, better-sqlite3 with params)

2. **Secure Password Storage**  
   - **Never store passwords in plaintext**  
   - Use **bcrypt**, **argon2**, or **scrypt** with proper work factor/salt  
   - Example: `bcrypt.hash(password, 12)`

3. **Stop XSS (both Reflected & Stored)**  
   - Implement proper **input validation** + **output encoding**  
   - Use a templating engine with auto-escaping (e.g. EJS with proper config)  
   - Consider adding **Content-Security-Policy (CSP)** header

4. **Fix Broken Authentication**  
   - Implement secure session management  
   - Use **httpOnly**, **Secure**, **SameSite=Strict** cookies  
   - Add **account lockout** / rate limiting on login attempts  
   - Consider adding **CSRF protection** for state-changing actions

5. **Improve Security Configuration**  
   - Add important security headers:
     ```http
     Content-Security-Policy: default-src 'self'
     X-Content-Type-Options: nosniff
     X-Frame-Options: DENY
     X-XSS-Protection: 1; mode=block
