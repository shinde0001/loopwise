# file: main.py
import pandas as pd
import joblib
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

members = pd.read_csv("members.csv")
columns = ["months", "rides_per_month", "complaints"]
x_train, x_test, y_train, y_test = train_test_split(members[columns], members["left"], test_size=0.25, random_state=0)
model = LogisticRegression(max_iter=1000).fit(x_train, y_train)
package = {
    "model": model,
    "columns": columns,
    "low": x_train.min().tolist(),
    "high": x_train.max().tolist(),
    "threshold": 0.3,
}
joblib.dump(package, "package.joblib")

package = joblib.load("package.joblib")


def answer(text):
    parts = text.split()
    if len(parts) != len(package["columns"]):
        return "Please give " + str(len(package["columns"])) + " numbers: " + ", ".join(package["columns"])
    try:
        values = [float(part) for part in parts]
    except ValueError:
        return "Please give numbers only."
    for name, value, low, high in zip(package["columns"], values, package["low"], package["high"]):
        if not low <= value <= high:
            return "No answer: " + name + " " + str(value) + " is outside " + str(low) + " to " + str(high)
    row = pd.DataFrame([values], columns=package["columns"])
    chance = float(package["model"].predict_proba(row)[0, 1])
    if chance >= package["threshold"]:
        return "chance " + str(round(chance * 100)) + " percent: call this member"
    return "chance " + str(round(chance * 100)) + " percent: no call needed"


for request in ["3 2 3", "40 25 0", "18 12 1", "3 2", "x 2 3", "400 12 1"]:
    print(request, "->", answer(request))
# file: members.csv
member,months,rides_per_month,complaints,left
M001,25,14,0,0
M002,26,27,4,0
M003,14,7,2,0
M004,17,24,1,0
M005,10,9,3,1
M006,31,7,0,0
M007,14,23,2,0
M008,36,17,2,0
M009,43,6,2,1
M010,47,7,0,0
M011,16,15,1,1
M012,21,34,0,0
M013,19,11,2,0
M014,39,8,0,0
M015,21,8,0,0
M016,40,20,0,0
M017,9,27,2,0
M018,35,8,1,0
M019,16,24,1,0
M020,38,13,1,0
M021,23,24,0,0
M022,13,15,0,0
M023,11,7,0,1
M024,45,17,1,0
M025,39,13,1,0
M026,37,17,2,1
M027,39,34,0,0
M028,14,14,1,0
M029,40,19,0,0
M030,23,11,0,0
M031,45,19,0,0
M032,37,20,4,1
M033,44,17,1,1
M034,29,13,1,0
M035,33,24,0,0
M036,10,13,1,0
M037,3,10,2,1
M038,40,12,3,1
M039,40,19,1,0
M040,6,19,0,0
M041,41,2,1,0
M042,3,4,0,0
M043,3,15,1,0
M044,32,23,0,0
M045,21,11,2,0
M046,27,26,1,1
M047,47,15,3,1
M048,1,17,0,0
M049,34,10,1,1
M050,20,10,0,0
M051,26,13,3,0
M052,8,17,1,0
M053,23,17,2,1
M054,14,10,3,0
M055,3,26,1,0
M056,42,23,0,0
M057,14,9,0,0
M058,22,17,0,0
M059,3,13,1,0
M060,36,17,1,0
M061,20,18,0,0
M062,22,13,1,0
M063,22,26,0,0
M064,45,12,0,0
M065,10,24,0,0
M066,41,26,0,0
M067,25,22,1,0
M068,32,17,0,0
M069,15,20,2,0
M070,23,25,2,1
M071,34,3,0,0
M072,14,0,2,0
M073,7,17,1,1
M074,39,19,0,0
M075,34,0,0,0
M076,32,3,1,0
M077,1,3,3,1
M078,3,0,1,1
M079,25,3,2,1
M080,6,0,0,1
M081,20,29,0,0
M082,10,20,0,0
M083,34,4,1,0
M084,39,27,3,1
M085,35,21,4,0
M086,25,9,2,1
M087,1,14,1,0
M088,32,26,0,0
M089,25,25,0,0
M090,22,16,0,0
M091,39,12,0,0
M092,27,23,0,0
M093,10,25,0,0
M094,45,7,0,0
M095,32,16,1,0
M096,22,2,1,0
M097,9,22,0,0
M098,44,18,2,0
M099,3,16,2,0
M100,41,16,3,1
M101,2,25,1,0
M102,6,17,1,0
M103,34,8,0,0
M104,37,11,0,1
M105,27,16,0,0
M106,44,6,2,1
M107,17,17,0,1
M108,23,21,0,0
M109,39,18,0,0
M110,8,14,1,0
M111,15,17,0,0
M112,17,28,0,0
M113,19,9,1,1
M114,38,18,1,0
M115,10,28,0,0
M116,12,12,0,1
M117,2,4,0,1
M118,27,14,0,0
M119,6,14,1,0
M120,25,7,1,1
M121,14,0,0,1
M122,7,12,1,0
M123,29,19,0,0
M124,30,9,0,0
M125,6,9,0,0
M126,40,9,0,0
M127,20,10,1,0
M128,44,0,1,1
M129,41,18,3,1
M130,17,0,1,1
M131,48,14,2,0
M132,39,17,0,0
M133,8,8,3,1
M134,27,18,0,0
M135,14,6,1,0
M136,18,12,1,1
M137,45,20,0,0
M138,20,8,0,0
M139,45,5,3,1
M140,10,14,1,1
M141,31,0,2,0
M142,44,22,1,0
M143,1,11,0,0
M144,41,10,0,0
M145,19,17,1,0
M146,22,0,0,1
M147,46,18,0,0
M148,23,16,2,0
M149,15,16,0,0
M150,25,25,2,0
M151,48,11,1,0
M152,46,23,2,0
M153,27,3,1,0
M154,36,31,1,0
M155,46,7,0,1
M156,23,26,0,0
M157,44,16,1,1
M158,13,12,3,0
M159,21,0,0,0
M160,13,10,1,1
M161,13,14,0,0
M162,25,14,1,1
M163,36,22,1,1
M164,27,23,0,0
M165,7,16,3,1
M166,40,21,2,0
M167,3,20,0,0
M168,18,20,0,0
M169,19,3,1,0
M170,33,6,0,0
M171,8,5,0,0
M172,14,11,1,0
M173,33,12,0,0
M174,48,9,1,0
M175,19,17,0,0
M176,44,10,0,0
M177,9,18,0,0
M178,2,20,0,0
M179,5,18,3,1
M180,45,20,0,0
M181,25,8,1,0
M182,7,13,1,0
M183,20,20,1,0
M184,32,19,1,0
M185,6,13,1,0
M186,19,12,0,0
M187,16,9,1,0
M188,17,11,0,0
M189,4,13,0,0
M190,2,14,3,1
M191,4,7,0,0
M192,29,7,0,0
M193,48,13,3,1
M194,48,26,2,0
M195,8,7,0,1
M196,43,1,0,1
M197,12,14,2,1
M198,44,2,0,0
M199,7,8,0,0
M200,17,7,0,0
