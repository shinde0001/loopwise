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

private:
    int number_ = 0;
    int seats_ = 1;
};

int main() {
    std::vector<Cabin> cabins;
    int number = 0;
    int seats = 0;
    while (std::cin >> number >> seats) {
        cabins.push_back(Cabin(number, seats));
    }
    for (const auto& c : cabins) {
        std::cout << "Cabin " << c.number() << " (" << c.seats() << " seats)\n";
    }
    return 0;
}
