#include <iostream>
#include <string>
#include <vector>

class Cabin {
public:
    void set_number(int number) {
        number_ = number;
    }
    void set_seats(int seats) {
        seats_ = seats;
    }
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
    int seats_ = 8;
    int guests_ = 0;
};

int main() {
    std::vector<Cabin> cabins;
    std::string order;
    int number = 0;
    int value = 0;
    while (std::cin >> order >> number >> value) {
        if (order == "cabin") {
            Cabin c;
            c.set_number(number);
            cabins.push_back(c);
            std::cout << "Cabin " << number << ": " << value << " seats\n";
        }
    }
    return 0;
}
