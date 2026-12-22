class Station(list):
    def dock(self, number):
        if len(self) >= 2:
            raise ValueError("station full")
        self.append(number)


station = Station()
station.dock(7)
station.dock(8)
station.append(9)
print(len(station), station)
