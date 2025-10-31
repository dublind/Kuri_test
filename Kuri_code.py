#make a backend for the main.html file
from flask import Flask, render_template

app = Flask(__name__)
@app.route('/')
def home():
    return render_template('main.html')
if __name__ == '__main__':
    app.run(debug=True)


#run the app with python Kuri_code.py
#then go to http://127.0.0.1:3000/
