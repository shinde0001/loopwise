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
    int number() const {
        return number_;
    }
    int free_seats() const {
        return seats_ - guests_;
    }

private:
    int number_ = 0;
    int seats_ = 0;
    int guests_ = 0;
};

void report(const Cabin& c) {
    std::cout << "Cabin " << c.number() << ": " << c.free_seats() << " free\n";
}

int main() {
    Cabin big(4, 40);
    big.board(30);
    report(big);
    const Cabin spare(9, 8);
    report(spare);
    return 0;
}
