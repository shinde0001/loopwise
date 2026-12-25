#include <algorithm>
#include <iostream>
#include <vector>

class Departure {
public:
    Departure(int hour, int minute) : minutes_(hour * 60 + minute) {}

    int hour() const {
        return minutes_ / 60;
    }
    int minute() const {
        return minutes_ % 60;
    }
    bool operator==(const Departure& other) const {
        return minutes_ == other.minutes_;
    }
    bool operator<(const Departure& other) const {
        return minutes_ < other.minutes_;
    }

private:
    int minutes_ = 0;
};

std::ostream& operator<<(std::ostream& out, const Departure& d) {
    out << (d.hour() < 10 ? "0" : "") << d.hour() << ":" << (d.minute() < 10 ? "0" : "") << d.minute();
    return out;
}

int main() {
    std::vector<Departure> day;
    int hour = 0;
    int minute = 0;
    while (std::cin >> hour >> minute) {
        day.push_back(Departure(hour, minute));
    }
    std::sort(day.begin(), day.end());
    for (std::size_t i = 0; i < day.size(); i++) {
        if (i == 0 || day[i] != day[i - 1]) {
            std::cout << day[i] << "\n";
        }
    }
    return 0;
}
