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
    bool operator<(const Departure& other) const {
        return minutes_ < other.minutes_;
    }

private:
    int minutes_ = 0;
};

std::ostream& operator<<(std::ostream& out, const Departure& d) {
    out << d.hour() << ":" << (d.minute() < 10 ? "0" : "") << d.minute();
    return out;
}

int main() {
    std::vector<Departure> day = {Departure(14, 30), Departure(8, 5), Departure(11, 0)};
    std::sort(day.begin(), day.end());
    for (const auto& d : day) {
        std::cout << d << "\n";
    }
    return 0;
}
