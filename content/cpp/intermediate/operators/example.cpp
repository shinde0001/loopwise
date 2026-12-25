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
    bool operator==(const Cabin& other) const {
        return number_ == other.number_ && seats_ == other.seats_;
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
    std::vector<Cabin> cabins = {Cabin(7, 8), Cabin(4, 40), Cabin(9, 8)};
    std::sort(cabins.begin(), cabins.end());
    for (const auto& c : cabins) {
        std::cout << c << "\n";
    }
    std::cout << (cabins[0] == Cabin(4, 40)) << "\n";
    return 0;
}
