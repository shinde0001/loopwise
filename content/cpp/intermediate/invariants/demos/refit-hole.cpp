#include <iostream>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        return true;
    }
    void refit(int seats) {
        seats_ = seats;
    }
    int free_seats() const {
        return seats_ - guests_;
    }

private:
    int seats_ = 1;
    int guests_ = 0;
};

int main() {
    Cabin c(12);
    c.board(12);
    c.refit(8);
    std::cout << "Cabin 9: " << c.free_seats() << " free\n";
    return 0;
}
