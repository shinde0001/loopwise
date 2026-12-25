#include <algorithm>
#include <iostream>
#include <vector>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    int number() const {
        return number_;
    }
    int seats() const {
        return seats_;
    }
    bool operator<(const Cabin& other) const {
        return number_ < other.number_;
    }

private:
    int number_ = 0;
    int seats_ = 1;
};

std::ostream& operator<<(std::ostream& out, const Cabin& c) {
    out << "Cabin " << c.number() << " (" << c.seats() << " seats)";
    return out;
}

int main() {
    std::vector<Cabin> cabins;
    int number = 0;
    int seats = 0;
    while (std::cin >> number >> seats) {
        cabins.push_back(Cabin(number, seats));
    }
    std::sort(cabins.begin(), cabins.end());
    for (const auto& c : cabins) {
        std::cout << c << "\n";
    }
    return 0;
}
