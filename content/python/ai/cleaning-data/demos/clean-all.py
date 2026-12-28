# file: main.py
import pandas as pd

raw = pd.read_csv("trips_dirty.csv")
table = raw.copy()
table["temp_filled"] = table["temperature"].isna()
table["temperature"] = table.groupby("date")["temperature"].transform("first")

copies = table.duplicated(subset=["date", "station"])
impossible = (table["trips"] < 0) | (table["trips"] > 500)
clean = table[~copies & ~impossible]

print("raw", len(raw), "= kept", len(clean), "+ copies", copies.sum(), "+ impossible", impossible.sum())
print("Mean trips before:", round(raw["trips"].mean(), 1), "after:", round(clean["trips"].mean(), 1))
print("Busiest day kept:", clean["trips"].max())
print("Temperatures filled:", clean["temp_filled"].sum())
# file: trips_dirty.csv
date,station,weather,temperature,trips
2025-01-01,Harbour,rain,6,94
2025-01-01,Station Square,rain,6,132
2025-01-01,Hill Park,rain,6,51
2025-01-02,Harbour,rain,3,86
2025-01-02,Station Square,rain,3,107
2025-01-02,Hill Park,rain,,49
2025-01-03,Harbour,rain,5,92
2025-01-03,Station Square,rain,5,138
2025-01-03,Hill Park,rain,5,51
2025-01-04,Harbour,rain,8,103
2025-01-04,Station Square,rain,8,143
2025-01-04,Hill Park,rain,8,51
2025-01-05,Harbour,sunny,7,183
2025-01-05,Station Square,sunny,7,196
2025-01-05,Hill Park,sunny,7,129
2025-01-06,Harbour,cloudy,6,145
2025-01-06,Station Square,cloudy,6,192
2025-01-06,Hill Park,cloudy,6,93
2025-01-07,Harbour,cloudy,8,151
2025-01-07,Station Square,cloudy,8,196
2025-01-07,Hill Park,cloudy,8,111
2025-01-08,Harbour,rain,6,99
2025-01-08,Station Square,rain,6,134
2025-01-08,Hill Park,rain,6,48
2025-01-09,Harbour,sunny,7,177
2025-01-09,Station Square,sunny,7,199
2025-01-09,Hill Park,sunny,7,126
2025-01-10,Harbour,sunny,8,191
2025-01-10,Station Square,sunny,8,208
2025-01-10,Hill Park,sunny,8,158
2025-01-11,Harbour,rain,7,109
2025-01-11,Station Square,rain,7,136
2025-01-11,Hill Park,rain,7,44
2025-01-12,Harbour,sunny,8,176
2025-01-12,Station Square,sunny,8,204
2025-01-12,Hill Park,sunny,8,127
2025-01-13,Harbour,rain,8,118
2025-01-13,Station Square,rain,8,135
2025-01-13,Hill Park,rain,8,60
2025-01-14,Harbour,cloudy,8,147
2025-01-14,Station Square,cloudy,8,176
2025-01-14,Hill Park,cloudy,,109
2025-01-15,Harbour,sunny,7,164
2025-01-15,Station Square,sunny,7,195
2025-01-15,Hill Park,sunny,7,130
2025-01-16,Harbour,rain,12,124
2025-01-16,Station Square,rain,12,167
2025-01-16,Hill Park,rain,12,76
2025-01-17,Harbour,rain,12,115
2025-01-17,Station Square,rain,12,151
2025-01-17,Hill Park,rain,12,81
2025-01-18,Harbour,rain,12,117
2025-01-18,Station Square,rain,12,161
2025-01-18,Hill Park,rain,12,76
2025-01-19,Harbour,rain,11,108
2025-01-19,Station Square,rain,11,153
2025-01-19,Hill Park,rain,11,97
2025-01-20,Harbour,rain,8,107
2025-01-20,Station Square,rain,8,130
2025-01-20,Hill Park,rain,8,61
2025-01-21,Harbour,cloudy,13,-30
2025-01-21,Station Square,cloudy,13,215
2025-01-21,Hill Park,cloudy,13,136
2025-01-22,Harbour,rain,10,119
2025-01-22,Station Square,rain,10,146
2025-01-22,Hill Park,rain,10,72
2025-01-23,Harbour,sunny,13,207
2025-01-23,Station Square,sunny,13,230
2025-01-23,Hill Park,sunny,13,165
2025-01-24,Harbour,cloudy,9,151
2025-01-24,Station Square,cloudy,9,179
2025-01-24,Hill Park,cloudy,9,108
2025-01-25,Harbour,cloudy,12,153
2025-01-25,Station Square,cloudy,12,214
2025-01-25,Hill Park,cloudy,12,130
2025-01-26,Harbour,rain,11,119
2025-01-26,Station Square,rain,11,153
2025-01-26,Hill Park,rain,11,83
2025-01-27,Harbour,rain,16,147
2025-01-27,Station Square,rain,16,170
2025-01-27,Hill Park,rain,16,104
2025-01-28,Harbour,sunny,14,205
2025-01-28,Station Square,sunny,14,228
2025-01-28,Hill Park,sunny,14,165
2025-01-29,Harbour,cloudy,11,183
2025-01-29,Station Square,cloudy,11,208
2025-01-29,Hill Park,cloudy,11,126
2025-01-30,Harbour,rain,16,146
2025-01-30,Station Square,rain,16,173
2025-01-30,Hill Park,rain,16,97
2025-01-31,Harbour,cloudy,17,199
2025-01-31,Station Square,cloudy,17,222
2025-01-31,Hill Park,cloudy,17,152
2025-02-01,Harbour,sunny,15,199
2025-02-01,Station Square,sunny,15,230
2025-02-01,Hill Park,sunny,15,167
2025-02-02,Harbour,cloudy,15,171
2025-02-02,Station Square,cloudy,,206
2025-02-02,Hill Park,cloudy,15,137
2025-02-03,Harbour,rain,14,138
2025-02-03,Station Square,rain,14,160
2025-02-03,Hill Park,rain,14,91
2025-02-04,Harbour,rain,15,141
2025-02-04,Station Square,rain,15,167
2025-02-04,Hill Park,rain,15,96
2025-02-05,Harbour,sunny,15,225
2025-02-05,Station Square,sunny,15,223
2025-02-05,Hill Park,sunny,15,180
2025-02-06,Harbour,cloudy,17,186
2025-02-06,Station Square,cloudy,17,210
2025-02-06,Hill Park,cloudy,17,138
2025-02-07,Harbour,sunny,15,211
2025-02-07,Station Square,sunny,15,232
2025-02-07,Hill Park,sunny,15,170
2025-02-08,Harbour,cloudy,17,195
2025-02-08,Station Square,cloudy,17,211
2025-02-08,Hill Park,cloudy,17,141
2025-02-09,Harbour,rain,17,147
2025-02-09,Station Square,rain,17,172
2025-02-09,Hill Park,rain,17,101
2025-02-10,Harbour,cloudy,17,193
2025-02-10,Station Square,cloudy,17,226
2025-02-10,Hill Park,cloudy,17,138
2025-02-11,Harbour,rain,21,160
2025-02-11,Station Square,rain,21,182
2025-02-11,Hill Park,rain,21,119
2025-02-12,Harbour,cloudy,21,214
2025-02-12,Station Square,cloudy,21,224
2025-02-12,Hill Park,cloudy,21,176
2025-02-13,Harbour,cloudy,17,217
2025-02-13,Station Square,cloudy,17,9999
2025-02-13,Hill Park,cloudy,17,125
2025-02-14,Harbour,cloudy,20,198
2025-02-14,Station Square,cloudy,20,235
2025-02-14,Hill Park,cloudy,20,160
2025-02-15,Harbour,rain,20,154
2025-02-15,Station Square,rain,20,188
2025-02-15,Hill Park,rain,20,117
2025-02-16,Harbour,cloudy,22,204
2025-02-16,Station Square,cloudy,22,260
2025-02-16,Hill Park,cloudy,22,181
2025-02-17,Harbour,sunny,18,226
2025-02-17,Station Square,sunny,18,246
2025-02-17,Hill Park,sunny,18,186
2025-02-18,Harbour,rain,23,173
2025-02-18,Station Square,rain,23,204
2025-02-18,Hill Park,rain,23,123
2025-02-19,Harbour,rain,20,149
2025-02-19,Station Square,rain,20,187
2025-02-19,Hill Park,rain,20,115
2025-02-20,Harbour,cloudy,22,226
2025-02-20,Station Square,cloudy,22,232
2025-02-20,Hill Park,cloudy,22,170
2025-02-21,Harbour,rain,23,166
2025-02-21,Station Square,rain,23,190
2025-02-21,Hill Park,rain,23,117
2025-02-22,Harbour,rain,23,160
2025-02-22,Station Square,rain,23,204
2025-02-22,Hill Park,rain,23,130
2025-02-23,Harbour,sunny,20,235
2025-02-23,Station Square,sunny,20,248
2025-02-23,Hill Park,sunny,20,197
2025-02-24,Harbour,rain,22,161
2025-02-24,Station Square,rain,22,191
2025-02-24,Hill Park,rain,22,135
2025-02-25,Harbour,sunny,23,256
2025-02-25,Station Square,sunny,23,261
2025-02-25,Hill Park,sunny,23,195
2025-02-26,Harbour,cloudy,22,213
2025-02-26,Station Square,cloudy,22,240
2025-02-26,Hill Park,cloudy,22,165
2025-02-27,Harbour,cloudy,23,212
2025-02-27,Station Square,cloudy,23,239
2025-02-27,Hill Park,cloudy,23,174
2025-02-28,Harbour,rain,24,183
2025-02-28,Station Square,rain,24,183
2025-02-28,Hill Park,rain,24,126
2025-02-29,Harbour,cloudy,24,224
2025-02-29,Station Square,cloudy,24,242
2025-02-29,Hill Park,cloudy,24,188
2025-01-04,Station Square,rain,8,143
2025-01-26,Hill Park,rain,11,83
