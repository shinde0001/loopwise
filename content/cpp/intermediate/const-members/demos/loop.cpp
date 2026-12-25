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
    int seats_ = 0;
};

int total_seats(const std::vector<Cabin>& cabins) {
    int total = 0;
    for (const auto& c : cabins) {
        total += c.seats();
    }
    return total;
}

int main() {
    std::vector<Cabin> cabins = {Cabin(4, 40), Cabin(7, 8), Cabin(9, 8)};
    std::cout << cabins.size() << " cabins, " << total_seats(cabins) << " seats\n";
    return 0;
}
