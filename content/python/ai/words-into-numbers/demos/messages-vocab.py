# file: main.py
import pandas as pd

messages = pd.read_csv("messages.csv")
vocabulary = sorted({word for text in messages["text"] for word in text.split()})
print("Different words:", len(vocabulary))
print(vocabulary[:8])

first = messages["text"][0]
row = [first.split().count(word) for word in vocabulary]
print(first)
print("Words with a count above 0:", [w for w, n in zip(vocabulary, row) if n > 0])
print("Messages:", len(messages), "Row length:", len(row))
# file: messages.csv
text,spam
helmet reply the bike your,0
tomorrow win your today,0
cheap helmet reply account,1
reply see you your you won,0
booking your today the bike,0
account you won ride please,1
reply station tomorrow your,0
today reply helmet ride,0
ride please thanks booking,0
ride reply tomorrow helmet,0
your ride see you bonus,0
your the bike urgent ride,0
station today ride bonus,0
station account please see you,0
win today account prize,1
see you please station your,0
helmet please reply limited,1
pickup today ride booking,0
tomorrow ride your please,0
you won ride offer your,1
ride please station ride,0
thanks cheap reply ride,1
today reply station the bike,0
see you helmet please account,0
click now win ride today,1
account offer your ride,0
ride account pickup the bike,0
tomorrow today please station,0
ride account station pickup,0
thanks reply station today,0
today free bonus please,1
booking see you account ride,0
bonus today click now please,1
ride your the bike please,0
please account thanks pickup,0
account thanks your station,0
account station ride please,0
bonus ride reply prize,1
tomorrow please free account,1
helmet returned your please,0
station ride please ride,0
please offer today click now,1
reply offer your limited,1
offer account bonus reply,1
tomorrow today cheap reply,0
pickup account see you reply,0
today free station ride,0
ride account reply booking,0
tomorrow ride account station,0
helmet ride reply booking,0
thanks reply tomorrow your,0
please today helmet see you,0
the bike ride please account,0
account pickup ride please,0
reply free prize please,1
win limited reply please,1
thanks account today see you,0
limited your today offer,1
reply ride the bike tomorrow,0
account see you reply tomorrow,0
account offer please station,0
helmet see you account please,0
please your win bonus,1
pickup please today station,0
free today urgent ride,1
urgent cheap account your,1
bonus reply win ride,1
ride ride tomorrow today,0
pickup account please the bike,0
helmet limited ride your,0
free your offer ride,1
prize please your win,1
account pickup helmet today,0
limited today booking your,1
reply you won click now today,1
account tomorrow your returned,0
your the bike see you account,0
ride thanks today ride,0
reply today cheap win,1
reply thanks today tomorrow,0
helmet tomorrow your ride,0
win reply offer account,1
reply account booking returned,0
free reply booking today,1
your please helmet bonus,0
returned reply pickup your,0
offer account pickup ride,1
ride booking account ride,0
returned reply please booking,0
the bike ride today ride,0
tomorrow thanks your account,0
your free ride returned,0
prize free please account,1
ride station please reply,0
reply the bike please thanks,0
urgent ride click now your,1
booking free your reply,1
ride account station limited,1
booking reply returned please,0
your prize urgent ride,1
reply returned thanks account,0
win bonus account today,1
ride helmet tomorrow please,0
ride click now thanks today,1
please thanks pickup today,0
today reply helmet pickup,0
ride returned see you today,0
reply station the bike ride,0
tomorrow pickup ride account,0
station today reply thanks,0
free please your urgent,1
thanks returned today your,0
ride please account pickup,0
win please cheap your,1
your pickup ride today,0
account reply tomorrow thanks,0
reply ride you won prize,1
today prize please urgent,1
account reply station see you,0
please helmet the bike ride,0
