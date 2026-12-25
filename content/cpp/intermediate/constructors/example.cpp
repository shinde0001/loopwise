#include <iostream>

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
    Cabin big(4, 40);
    Cabin small(7, 8);
    big.board(30);
    small.board(30);
    std::cout << "Cabin " << big.number() << ": " << big.free_seats() << " free\n";
    std::cout << "Cabin " << small.number() << ": " << small.free_seats() << " free\n";
    return 0;
}
