#include <iostream>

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

private:
    int number_ = 0;
    int seats_ = 8;
    int guests_ = 0;
};

int main() {
    Cabin big;
    big.set_number(4);
    if (!big.board(30)) {
        std::cout << "Cabin " << big.number() << ": 30 guests refused\n";
    }
    return 0;
}
