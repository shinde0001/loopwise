#include <iostream>
#include <string>
#include <vector>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        return true;
    }
    int number() {
        return number_;
    }
    int free_seats() {
        return seats_ - guests_;
    }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
};

int main() {
    std::vector<Cabin> cabins;
    std::string order;
    while (std::cin >> order) {
        if (order == "cabin") {
            int number = 0;
            int seats = 0;
            std::cin >> number >> seats;
            cabins.push_back(Cabin(number, seats));
        } else if (order == "board") {
            int number = 0;
            int count = 0;
            std::cin >> number >> count;
            for (auto& c : cabins) {
                if (c.number() == number && !c.board(count)) {
                    std::cout << "Refused\n";
                }
            }
        }
    }
    return 0;
}
