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

void board(std::vector<Cabin>& cabins, int number, int count) {
    for (auto& c : cabins) {
        if (c.number() == number) {
            if (c.board(count)) {
                std::cout << "Cabin " << number << ": " << c.free_seats() << " free\n";
            } else {
                std::cout << "Refused\n";
            }
            return;
        }
    }
    std::cout << "No such cabin\n";
}

int main() {
    std::vector<Cabin> cabins;
    std::string order;
    int number = 0;
    int value = 0;
    while (std::cin >> order >> number >> value) {
        if (order == "cabin") {
            cabins.push_back(Cabin(number, value));
            std::cout << "Cabin " << number << ": " << value << " seats\n";
        } else if (order == "board") {
            board(cabins, number, value);
        }
    }
    return 0;
}
