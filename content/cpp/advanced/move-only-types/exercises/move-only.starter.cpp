#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Seat {
public:
    explicit Seat(int number) : number_(number) {}
    ~Seat() {
        if (number_ != 0) {
            std::cout << "seat " << number_ << " is free again\n";
        }
    }
    int number() const {
        return number_;
    }

private:
    int number_ = 0;
};

int main() {
    std::vector<Seat> seats;
    int number = 0;
    while (std::cin >> number) {
        seats.push_back(Seat(number));
    }
    std::cout << seats.size() << " seats held\n";
    return 0;
}
