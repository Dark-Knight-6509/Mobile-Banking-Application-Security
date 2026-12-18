#!/usr/bin/env python3
# Python-3 Flask reimplementation of InsecureBankv2 AndroLabServer (same endpoints/responses).
# Logs received credentials to prove cleartext transmission (F-04). Uses the original mydb.db.
import sqlite3, json, sys, datetime
from flask import Flask, request
app = Flask(__name__)
DB = r"D:/mobile-banking-security/01_source/InsecureBankv2/AndroLabServer/mydb.db"

def log(tag, data):
    line = f"[{datetime.datetime.now():%H:%M:%S}] {tag}: {data}"
    print(line, flush=True)
    open(r"D:/mobile-banking-security/03_tool_output/backend_captured_traffic.log","a").write(line+"\n")

def q(sql, args=()):
    c = sqlite3.connect(DB); c.row_factory = sqlite3.Row
    r = c.execute(sql, args).fetchall(); c.commit(); c.close(); return r

@app.route('/login', methods=['POST'])
def login():
    u = request.form.get('username'); p = request.form.get('password')
    log("POST /login  (CLEARTEXT CREDENTIALS RECEIVED)", f"username={u} password={p}")
    rows = q("select password from users where username=?", (u,))
    if rows and rows[0]['password'] == p: msg = "Correct Credentials"
    elif rows: msg = "Wrong Password"
    else: msg = "User Does not Exist"
    return json.dumps({"message": msg, "user": u})

@app.route('/devlogin', methods=['POST'])
def devlogin():
    u = request.form.get('username')
    log("POST /devlogin (DEVELOPER BACKDOOR - no password check!)", f"username={u}")
    return json.dumps({"message": "Correct Credentials", "user": u})

@app.route('/getaccounts', methods=['POST'])
def getaccounts():
    u = request.form.get('username'); p = request.form.get('password')
    log("POST /getaccounts (CLEARTEXT)", f"username={u} password={p}")
    rows = q("select password from users where username=?", (u,))
    if not rows or rows[0]['password'] != p:
        return json.dumps({"message": "Wrong Credentials so trx fail", "from": 0, "to": 0})
    frm = q("select account_number from accounts where user=? and type='from'", (u,))
    to  = q("select account_number from accounts where user=? and type='to'", (u,))
    return json.dumps({"message": "Correct Credentials so get accounts will continue",
                       "from": frm[0]['account_number'] if frm else 0,
                       "to": to[0]['account_number'] if to else 0})

@app.route('/dotransfer', methods=['POST'])
def dotransfer():
    u = request.form.get('username'); p = request.form.get('password')
    frm = request.form.get('from_acc'); to = request.form.get('to_acc'); amt = request.form.get('amount')
    log("POST /dotransfer (CLEARTEXT CREDS + TRANSFER)", f"user={u} pass={p} from={frm} to={to} amount={amt}")
    rows = q("select password from users where username=?", (u,))
    if not rows or rows[0]['password'] != p:
        return json.dumps({"message": "Wrong Credentials so trx fail", "from": frm, "to": to, "amount": amt})
    return json.dumps({"message": "Success", "from": frm, "to": to, "amount": amt})

@app.route('/changepassword', methods=['POST'])
def changepassword():
    u = request.form.get('username'); np = request.form.get('newpassword')
    log("POST /changepassword (CLEARTEXT NEW PASSWORD)", f"username={u} newpassword={np}")
    rows = q("select username from users where username=?", (u,))
    if not rows: return json.dumps({"message": "Error"})
    q("update users set password=? where username=?", (np, u))
    return json.dumps({"message": "Change Password Successful"})

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8888
    print(f"InsecureBankv2 AndroLabServer (py3) on 0.0.0.0:{port}", flush=True)
    app.run(host='0.0.0.0', port=port, threaded=True)
