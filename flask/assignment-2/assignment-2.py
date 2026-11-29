from flask import Flask, jsonify
import json

app = Flask(__name__)

# Read dictionary from JSON file
with open("flask/assignment-2/dictionary.json", encoding="utf-8") as file:
    dictionary = json.load(file)


# Translate an English word
@app.route("/translate/<word>")
def translate(word):
    word = word.lower()

    if word in dictionary:
        return jsonify({
            "English": word,
            "Finnish": dictionary[word]
        })

    return jsonify({
        "error": "Word not found"
    }), 404


# Show all available English words
@app.route("/words")
def words():
    return jsonify(list(dictionary.keys()))


if __name__ == "__main__":
    app.run(port=3000, debug=True)