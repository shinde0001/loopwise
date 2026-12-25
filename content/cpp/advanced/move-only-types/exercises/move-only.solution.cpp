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
    Seat(const Seat&) = delete;
    Seat& operator=(const Seat&) = delete;
    Seat(Seat&& other) noexcept : number_(std::exchange(other.number_, 0)) {}
    Seat& operator=(Seat&& other) noexcept {
        if (this != &other) {
            if (number_ != 0) {
                std::cout << "seat " << number_ << " is free again\n";
            }
            number_ = std::exchange(other.number_, 0);
        }
        return *this;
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
