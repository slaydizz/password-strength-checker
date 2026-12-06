from flask import Flask, render_template, request, jsonify
import secrets
import string

app = Flask(__name__)


def check_password(password):

    score = 0
    suggestions = []

    # Length check
    if len(password) >= 8:
        score += 1
    else:
        suggestions.append("Use at least 8 characters.")

    

    # Character checks
    if any(c.isupper() for c in password):
        score += 1
    else:
        suggestions.append("Add an uppercase letter.")

    if any(c.islower() for c in password):
        score += 1
    else:
        suggestions.append("Add a lowercase letter.")

    if any(c.isdigit() for c in password):
        score += 1
    else:
        suggestions.append("Include at least one number.")

    if any(c in string.punctuation for c in password):
        score += 1
    else:
        suggestions.append("Include a special character.")

    # Strength classification
    if score <= 2:
        strength = "Weak"
    elif score <= 3:
        strength = "Medium"
    elif score == 4:
        strength = "Strong"
    else:
        strength = "Very Strong"

    return {
        "score": score,
        "strength": strength,
        "suggestions": suggestions
    }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/check", methods=["POST"])
def check():

    data = request.get_json()
    password = data.get("password", "")

    if not password:
        return jsonify({"error": "Please enter a password."}), 400

    result = check_password(password)

    return jsonify(result)


# MEMORABLE PASSWORD GENERATOR

@app.route("/generate")
def generate():

    keyword = request.args.get("word", "").strip()

    if not keyword:
        return jsonify({"error": "Please enter a word."}), 400

    # Generate random numbers and symbols
    number = secrets.randbelow(90) + 10

    symbols = "!@#$%&*"

    symbol1 = secrets.choice(symbols)
    symbol2 = secrets.choice(symbols)

    # Generate one uppercase and one lowercase letter
    upper = secrets.choice(string.ascii_uppercase)
    lower = secrets.choice(string.ascii_lowercase)

    password = f"{keyword}{upper}{lower}{symbol1}{number}{symbol2}"

    return jsonify({"password": password})

if __name__ == "__main__":
    app.run(debug=True)