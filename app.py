from flask import Flask, render_template, jsonify
import requests
from bs4 import BeautifulSoup

app = Flask(__name__)

CONSULTANTS = {
    "Motilal Oswal": "https://www.motilaloswal.com/",
    "HDFC Securities": "https://www.hdfcsec.com/",
    "ICICI Direct": "https://www.icicidirect.com/",
    "Kotak Securities": "https://www.kotaksecurities.com/",
    "Angel One": "https://www.angelone.in/",
    "Sharekhan": "https://www.sharekhan.com/",
    "Axis Direct": "https://simplehai.axisdirect.in/",
    "Edelweiss": "https://www.edelweiss.in/",
    "SBI Caps": "https://www.sbicaps.com/",
    "IIFL": "https://www.indiainfoline.com/",
    "Prabhudas Lilladher": "https://www.plindia.com/",
    "JM Financial": "https://jmfl.com/",
    "Anand Rathi": "https://www.rathi.com/",
    "Geojit": "https://www.geojit.com/",
    "Parag Parikh": "https://www.ppfas.com/"
}

def scrape_consultants():
    data = []
    for name, url in CONSULTANTS.items():
        try:
            resp = requests.get(url, timeout=10, headers={"User-Agent": "Mozilla/5.0"})
            soup = BeautifulSoup(resp.text, "lxml")
            title = soup.title.string if soup.title else "No headline found"
            data.append({"consultant": name, "latest_view": title, "source": url})
        except Exception as e:
            data.append({"consultant": name, "latest_view": f"Error scraping: {e}", "source": url})
    return data

@app.route("/")
def home():
    recos = scrape_consultants()
    return render_template("index.html", recos=recos)

@app.route("/api/recommendations")
def api():
    return jsonify(scrape_consultants())

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))  # 👈 use Render's PORT if available
    app.run(host="0.0.0.0", port=port)